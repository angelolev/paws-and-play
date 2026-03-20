---
name: resolve-ticket
description: >
  Resuelve tickets de Jira del proyecto CC en gdgtacna.atlassian.net. Lee el ticket,
  entiende los requisitos, explora el codebase, ejecuta los cambios, verifica visualmente,
  y actualiza el estado del ticket con un comentario detallado.
  Invocar con `/resolve-ticket CC-1`.
---

# Skill: resolve-ticket

Cuando esta skill es invocada, sigue estos pasos **en orden**:

## Paso 1 — Parsear argumento

Extraer el ticket key del argumento (e.g., `CC-1`). Si no se provee, preguntar al usuario con qué ticket desea trabajar.

## Paso 2 — Obtener detalles del ticket

Llamar `mcp__atlassian__getJiraIssue` con:
- `cloudId`: `"gdgtacna.atlassian.net"`
- `issueIdOrKey`: el ticket key extraído

Extraer del resultado:
- Título (`summary`)
- Descripción (`description`)
- Estado actual (`status`)
- Assignee
- URLs vinculadas (Stitch, Figma, etc.)

**Si el ticket ya está en estado "Finalizada" o "Done"**, informar al usuario y detener la ejecución.

## Paso 3 — Analizar requisitos y recursos vinculados

Parsear la descripción del ticket para identificar:
- **Tipo de trabajo**: bug fix, feature, UI/style, refactor, docs
- **URLs de prototipos**: Stitch, Figma, u otros
- **Archivos/componentes mencionados** en la descripción
- **Criterios de aceptación**

Si hay recursos vinculados:
- **URL de Stitch** → obtener pantallas via `mcp__stitch__list_screens` / `mcp__stitch__get_screen`
- **URL de Figma** → delegar a skill `figma-to-ui` o extraer contexto directamente

## Paso 4 — Transicionar a "En curso"

1. Llamar `mcp__atlassian__getTransitionsForJiraIssue` con `cloudId` y `issueIdOrKey` para obtener las transiciones disponibles.
2. Identificar la transición hacia "En curso" / "In Progress" (típicamente id `"21"`).
3. Llamar `mcp__atlassian__transitionJiraIssue` con el `transitionId` correspondiente para mover el ticket.

## Paso 5 — Crear branch de Git

Crear un branch siguiendo conventional commits. El nombre se deriva del tipo de trabajo (paso 3) y el ticket key:

| Tipo de trabajo | Prefijo del branch |
|---|---|
| Bug fix | `fix/` |
| Feature | `feat/` |
| UI/style | `style/` |
| Refactor | `refactor/` |
| Docs | `docs/` |

La descripción corta se extrae del título del ticket en kebab-case.

Ejemplo: `fix/CC-1-corregir-defectos-visuales-landing`

```bash
git checkout -b <branch-name>
```

**IMPORTANTE**: El branch se crea ANTES de cualquier cambio de código para mantener main limpio.

## Paso 6 — Explorar el codebase

- Buscar archivos relevantes con Glob/Grep basándose en los componentes mencionados en el ticket.
- Leer la implementación actual de los componentes afectados.
- Si Chrome DevTools está disponible y la app está corriendo → tomar screenshot del estado actual con `mcp__chrome-devtools__take_screenshot` para comparar con el prototipo.
- Si Chrome DevTools no está disponible, continuar sin screenshots.

## Paso 7 — Planificar y ejecutar cambios

1. Identificar los archivos a modificar.
2. **Presentar el plan al usuario** antes de ejecutar, a menos que los cambios sean triviales o evidentes.
3. Hacer los cambios de código usando Edit/Write.

## Paso 8 — Verificar cambios

- Si Chrome DevTools está disponible → tomar screenshots después de los cambios y comparar visualmente con el prototipo.
- Si hay tests relevantes → ejecutarlos.
- Si ninguna verificación automática es posible, informar al usuario que debe verificar manualmente.

## Paso 9 — Commit y push

Hacer commit siguiendo conventional commits con el ticket key:

```bash
git add <archivos-modificados>
git commit -m "<type>(CC-X): descripción corta del cambio"
git push -u origin <branch-name>
```

El prefijo del commit debe coincidir con el tipo del branch:
- `fix/` → `fix(CC-X): ...`
- `feat/` → `feat(CC-X): ...`
- `style/` → `style(CC-X): ...`
- `refactor/` → `refactor(CC-X): ...`
- `docs/` → `docs(CC-X): ...`

## Paso 10 — Crear Pull Request

Usar `gh pr create` para crear un PR hacia main:

```bash
gh pr create --title "<type>(CC-X): descripción corta" --body "$(cat <<'EOF'
## Summary
- [bullets con los cambios realizados]

## Jira Ticket
[CC-X](https://gdgtacna.atlassian.net/browse/CC-X)

## Test plan
- [ ] Verificar visualmente contra prototipo
- [ ] Verificar que no hay regresiones

🤖 Generated with [Claude Code](https://claude.com/claude-code)
EOF
)"
```

**IMPORTANTE**: El PR se crea ANTES de transicionar a "Finalizada" para poder incluir el link del PR en el comentario de Jira.

## Paso 11 — Transicionar a "Finalizada"

1. Llamar `mcp__atlassian__getTransitionsForJiraIssue` para obtener las transiciones disponibles desde el estado actual.
2. Identificar la transición hacia "Finalizada" / "Done".
3. Llamar `mcp__atlassian__transitionJiraIssue` con el `transitionId` correspondiente.

## Paso 12 — Agregar comentario en Jira

Llamar `mcp__atlassian__addCommentToJiraIssue` con un comentario markdown estructurado:

```markdown
## Resolución

**Resumen:** [Descripción breve de lo que se hizo]

**Causa raíz:** [Si aplica, explicar la causa del problema]

### Archivos modificados
- `ruta/archivo1.tsx` — [descripción del cambio]
- `ruta/archivo2.css` — [descripción del cambio]

### Pull Request
[PR #N](url-del-pr)

### Resultado
[Descripción del resultado final. Si hay screenshots, incluirlos.]
```

## Paso 13 — Reportar al usuario

Mostrar un resumen final con:
- Branch creado
- Archivos modificados
- URL del PR
- Nuevo estado del ticket
- Enlace al ticket en Jira

---

## Notas

- **Degradación graceful**: Si Chrome DevTools no está disponible, saltar screenshots. Si no hay prototipo vinculado, trabajar solo con la descripción del ticket.
- **Cloud ID**: Siempre usar `gdgtacna.atlassian.net`.
- **Comentarios**: Siempre en formato markdown.
- **Orden de operaciones**: Branch → código → commit → PR → transición a Finalizada → comentario en Jira (para que el comentario pueda incluir el link del PR).

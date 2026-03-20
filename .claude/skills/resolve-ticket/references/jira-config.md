# Jira Configuration — Proyecto CC

## Conexión
- **Cloud ID**: `gdgtacna.atlassian.net`
- **Proyecto**: `CC` (Curso Claude)
- **Base URL**: `https://gdgtacna.atlassian.net/browse/`

## Flujo de estados (workflow)

```
Por hacer  →  En curso  →  Finalizada
```

### Transiciones comunes
| Desde | Hacia | Transition ID (típico) |
|---|---|---|
| Por hacer | En curso | `21` |
| En curso | Finalizada | `31` |

> **Nota**: Siempre verificar con `getTransitionsForJiraIssue` ya que los IDs pueden variar.

## Template de comentario de resolución

```markdown
## Resolución

**Resumen:** [Descripción breve de lo que se hizo]

**Causa raíz:** [Si aplica]

### Archivos modificados
- `ruta/archivo.ext` — [descripción del cambio]

### Pull Request
[PR #N](url-del-pr)

### Resultado
[Descripción del resultado final]
```

## Convención de branches

```
<type>/CC-<number>-<descripcion-kebab-case>
```

Tipos: `fix`, `feat`, `style`, `refactor`, `docs`

## Convención de commits

```
<type>(CC-<number>): descripción corta
```

import { Shield, Leaf, Smile } from 'lucide-react'

const values = [
  {
    icon: Shield,
    title: 'Durable',
    description: 'Built to withstand the most enthusiastic play sessions without losing its charm.',
    bg: 'bg-primary-container/40',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly',
    description: 'Natural materials that are safe for your pet and gentle on the planet.',
    bg: 'bg-secondary-container/50',
  },
  {
    icon: Smile,
    title: 'Fun',
    description: 'Designed with behavioral experts to ensure maximum engagement and joy.',
    bg: 'bg-tertiary-container/50',
  },
]

export default function ValueProps() {
  return (
    <section className="px-8 py-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        {values.map((v, i) => (
          <div
            key={v.title}
            className={`rounded-[3rem] p-10 ${v.bg} text-center flex flex-col items-center gap-5 ${i === 1 ? 'md:translate-y-5' : ''}`}
          >
            <div className="w-16 h-16 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-[0_4px_24px_rgba(49,47,35,0.06)]">
              <v.icon size={28} className="text-primary" />
            </div>
            <h3 className="text-xl font-bold text-on-surface">{v.title}</h3>
            <p className="text-on-surface-variant leading-relaxed text-base">{v.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

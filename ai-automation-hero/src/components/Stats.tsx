import { PopIn } from "./Reveal"

const stats = [
  { value: "72%", label: "less busywork", bg: "bg-pink" },
  { value: "1.4M", label: "tasks automated", bg: "bg-teal" },
  { value: "300+", label: "integrations", bg: "bg-blue" },
  { value: "4.9★", label: "avg. rating", bg: "bg-orange" },
]

export function Stats() {
  return (
    <section className="px-4 py-16 lg:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-5 lg:grid-cols-4">
        {stats.map((s, i) => (
          <PopIn key={s.label} delay={i * 0.07} rotate={i % 2 === 0 ? -2 : 2}>
            <div className={`flex flex-col items-center gap-1 rounded-2xl ${s.bg} p-6 text-center text-ink mBorder mShadow`}>
              <span className="font-display text-4xl font-bold leading-none sm:text-5xl">{s.value}</span>
              <span className="font-mono text-xs font-bold uppercase tracking-wide">{s.label}</span>
            </div>
          </PopIn>
        ))}
      </div>
    </section>
  )
}

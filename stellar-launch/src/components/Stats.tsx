import { stats } from "@/data"
import { Reveal } from "./Reveal"

export function Stats() {
  return (
    <section className="px-3 py-10 sm:px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="clay-soft flex flex-col items-center justify-center rounded-[32px] px-4 py-8 text-center">
              <span className="font-display text-4xl font-700 text-gradient-clay sm:text-5xl">
                {s.value}
              </span>
              <span className="mt-2 text-xs font-600 uppercase tracking-[0.22em] text-clay-muted">
                {s.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

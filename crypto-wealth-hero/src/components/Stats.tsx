import { Reveal } from "@/components/Reveal"
import { stats } from "@/data"

/* Solid ink block with hard dividers — pure flat color-blocking. */
export function Stats() {
  return (
    <section className="rule-t bg-ink px-4 py-14 text-paper sm:px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x-2 divide-paper/20 sm:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="px-3 py-4 text-center">
              <p className="font-display text-4xl font-bold tracking-tight text-amber sm:text-5xl">
                {s.value}
              </p>
              <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.12em] text-paper/70">
                {s.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

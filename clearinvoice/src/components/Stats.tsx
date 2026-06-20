import { STATS } from "@/data"
import { Reveal } from "./Reveal"

export function Stats() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid grid-cols-2 gap-px border-[1.5px] border-ink bg-ink lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="flex h-full flex-col justify-between bg-paper p-7 sm:p-10">
              <span
                className="type-giant text-[clamp(2.75rem,6vw,4.5rem)] text-ink"
              >
                {s.value}
              </span>
              <span className="overline mt-6 text-muted-foreground">
                {s.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

import { STATS } from "@/data"
import { Reveal } from "./Reveal"

/* Swiss numeric grid — big tabular figures, hairline dividers. */
export function Stats() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.06}
            className="border-t border-line px-1 py-7 lg:border-l lg:px-7 lg:[&:first-child]:border-l-0"
          >
            <div className="font-display text-[40px] leading-none font-semibold tracking-tight text-ink tabular md:text-[56px]">
              {s.value}
            </div>
            <div className="label mt-4">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

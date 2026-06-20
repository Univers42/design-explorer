import { STATS } from "@/data"
import { Reveal } from "./Reveal"

export function Stats() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-y-12 px-5 py-24 sm:px-8 md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="flex flex-col">
              <span
                className="text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-none tracking-tight"
                style={{ letterSpacing: "-0.05em" }}
              >
                {s.value}
                <span className="text-accent">.</span>
              </span>
              <span className="mt-3 text-sm text-paper/55">{s.label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

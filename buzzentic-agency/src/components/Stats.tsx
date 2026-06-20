import { STATS } from "@/data"
import { Reveal } from "@/components/Reveal"

/* Flat color-blocked stat row — each cell is a solid hue, no shadow, hard borders. */
const CELLS = [
  { bg: "bg-flame", on: "text-paper" },
  { bg: "bg-sky", on: "text-paper" },
  { bg: "bg-mint", on: "text-paper" },
  { bg: "bg-grape", on: "text-paper" },
]

export function Stats() {
  return (
    <section className="bg-ink">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-0 md:grid-cols-4">
        {STATS.map((s, i) => {
          const c = CELLS[i % CELLS.length]
          return (
            <Reveal key={s.label} delay={i * 0.06}>
              <div
                className={`${c.bg} ${c.on} flex flex-col items-center justify-center gap-1 border-2 border-ink px-4 py-10 text-center`}
              >
                <div className="font-sans text-4xl font-black tracking-tight md:text-5xl">
                  {s.value}
                </div>
                <div className="text-xs font-bold uppercase tracking-[0.14em] opacity-90">
                  {s.label}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

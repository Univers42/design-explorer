import { stats } from "@/data"
import { Reveal } from "./Reveal"

export function Stats() {
  return (
    <section id="proof" className="relative px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">
            Field proof
          </p>
          <h2 className="mt-3 font-serif text-4xl text-bark text-balance sm:text-5xl">
            Numbers that come up from the soil
          </h2>
          <p className="mt-4 text-lg text-soil/85 text-pretty">
            Measured across enrolled acreage and independent regenerative
            trials — not a brochure, the ground's own report.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="card-organic group h-full p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-leaf">
                <p className="font-serif text-5xl font-semibold text-forest transition-colors group-hover:text-leaf">
                  {s.value}
                </p>
                <div className="vein my-4 w-12" />
                <p className="text-sm leading-relaxed text-soil/85">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

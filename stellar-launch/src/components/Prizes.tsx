import { prizes } from "@/data"
import { Reveal } from "./Reveal"

export function Prizes() {
  return (
    <section id="prizes" className="scroll-mt-28 px-3 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-700 uppercase tracking-[0.3em] text-clay-violet-deep">
            [ the prizes ]
          </span>
          <h2 className="font-display mt-4 text-4xl font-700 leading-tight text-clay-ink sm:text-6xl">
            Capital that <span className="text-gradient-clay">won&apos;t</span> take a slice
          </h2>
          <p className="mt-4 text-base font-500 text-clay-muted">
            Every prize is equity-free. Win, and the money is yours to deploy.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {prizes.map((p, i) => {
            const Icon = p.icon
            return (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="clay-soft group flex h-full flex-col rounded-[36px] p-7">
                  <span
                    className="clay-chip mb-6 flex h-16 w-16 items-center justify-center rounded-3xl text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"
                    style={{ ["--c1" as string]: p.c1, ["--c2" as string]: p.c2 }}
                  >
                    <Icon className="h-8 w-8" strokeWidth={2.2} />
                  </span>
                  <span className="font-display text-3xl font-700 text-clay-ink">
                    {p.amount}
                  </span>
                  <h3 className="mt-1 text-lg font-700 text-clay-violet-deep">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm font-500 leading-relaxed text-clay-muted">
                    {p.blurb}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

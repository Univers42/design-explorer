import { categories } from "@/data"
import { Reveal } from "./Reveal"

export function Categories() {
  return (
    <section id="categories" className="scroll-mt-28 px-3 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <span className="text-xs font-700 uppercase tracking-[0.3em] text-clay-violet-deep">
              [ categories ]
            </span>
            <h2 className="font-display mt-4 text-4xl font-700 leading-tight text-clay-ink sm:text-5xl">
              Six tracks.
              <br />
              One <span className="text-gradient-clay">stellar</span> stage.
            </h2>
            <p className="mt-5 max-w-md text-base font-500 leading-relaxed text-clay-muted">
              Pick the lane where your venture shines brightest. Enter one, or
              go multi-track on the Orbit and Stellar tiers — the jury reviews
              every category independently.
            </p>
            <div className="clay mt-8 inline-flex items-center gap-3 rounded-3xl px-6 py-4">
              <span className="font-display text-3xl font-700 text-gradient-clay">
                1,388
              </span>
              <span className="text-sm font-600 text-clay-muted">
                ventures already in the running
              </span>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {categories.map((c, i) => {
              const Icon = c.icon
              return (
                <Reveal key={c.name} delay={i * 0.06}>
                  <button className="clay-soft group flex w-full cursor-pointer items-center gap-4 rounded-[32px] p-5 text-left">
                    <span
                      className="clay-chip flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white transition-transform duration-300 group-hover:scale-110"
                      style={{ ["--c1" as string]: c.c1, ["--c2" as string]: c.c2 }}
                    >
                      <Icon className="h-7 w-7" strokeWidth={2.2} />
                    </span>
                    <span>
                      <span className="block text-base font-700 text-clay-ink">
                        {c.name}
                      </span>
                      <span className="block text-sm font-500 text-clay-muted">
                        {c.count}
                      </span>
                    </span>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

import { FadeUp } from "./FadeUp"

const SPECS = [
  { k: "Weight", v: "184 g", sub: "Per shoe, US 9" },
  { k: "Stack height", v: "39 / 31 mm", sub: "Heel / forefoot" },
  { k: "Drop", v: "8 mm", sub: "Race geometry" },
  { k: "Plate", v: "4.2 mm", sub: "Full-length carbon" },
  { k: "Midsole", v: "ZeroGravity", sub: "N₂-infused foam" },
  { k: "Upper", v: "AeroKnit", sub: "Seamless one-piece" },
  { k: "Outsole", v: "GripLock", sub: "Multi-directional" },
  { k: "Durability", v: "500 km+", sub: "Tested lifespan" },
]

export function Specs() {
  return (
    <section id="specs" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <FadeUp>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-volt">
                The numbers
              </p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Spec sheet for the{" "}
                <span className="font-serif italic text-volt">obsessed</span>.
              </h2>
              <p className="mt-4 max-w-md text-lg text-muted-foreground">
                Nothing rounded up. The exact figures our R&D lab measures on
                every production run.
              </p>
              <div className="mt-8 rounded-2xl border border-volt/30 bg-volt/5 p-6">
                <p className="text-sm uppercase tracking-widest text-volt">
                  Lab verified
                </p>
                <p className="mt-2 text-3xl font-extrabold">−38%</p>
                <p className="text-muted-foreground">
                  average energy loss reduction vs. our previous flagship,
                  measured over a 5k tempo effort.
                </p>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {SPECS.map((s) => (
                <div key={s.k} className="bg-card p-6">
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground">
                    {s.k}
                  </dt>
                  <dd className="mt-2 text-2xl font-extrabold text-foreground">
                    {s.v}
                  </dd>
                  <dd className="text-xs text-muted-foreground">{s.sub}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

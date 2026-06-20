import { PROCESS } from "@/data"
import { Reveal } from "./Reveal"

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-film px-5 py-24 text-cream sm:px-8 sm:py-32"
    >
      {/* film-strip sprocket edges */}
      <div className="sprockets pointer-events-none absolute inset-y-0 left-0 w-3 opacity-70 sm:w-5" />
      <div className="sprockets pointer-events-none absolute inset-y-0 right-0 w-3 opacity-70 sm:w-5" />
      {/* warm projector glow */}
      <div
        aria-hidden="true"
        className="flicker pointer-events-none absolute -top-32 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,188,110,0.35), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mb-16 text-center">
          <span className="date-stamp text-xs uppercase tracking-[0.2em]">
            ● The process
          </span>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl leading-tight sm:text-6xl">
            From a feeling to a{" "}
            <span className="italic text-pink">finished print.</span>
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {PROCESS.map((p, i) => {
            const Icon = p.icon
            return (
              <Reveal key={p.step} delay={i * 0.12}>
                <div className="group relative h-full rounded-frame border border-cream/15 bg-cream/[0.04] p-8 transition-colors hover:border-pink/40 hover:bg-cream/[0.07]">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-6xl leading-none text-cream/15">
                      {p.step}
                    </span>
                    <span className="grid size-12 place-items-center rounded-frame border border-cream/25 text-pink">
                      <Icon className="size-5.5" strokeWidth={1.5} />
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-2xl">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">
                    {p.body}
                  </p>
                  {/* dashed connector */}
                  {i < PROCESS.length - 1 && (
                    <span className="absolute -right-3 top-1/2 hidden font-mono text-pink/50 md:block">
                      ▸
                    </span>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

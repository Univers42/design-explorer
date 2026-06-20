import { FEATURES } from "@/data"
import { Reveal } from "@/components/Reveal"

export function Features() {
  return (
    <section id="features" className="px-3 py-20 sm:px-5">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-brass-400">
              The Workshop
            </span>
            <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.2rem)] font-bold leading-tight tracking-tight text-parchment-50 emboss">
              Every tool on the bench
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-parchment-200/80">
              Six precision instruments for building, sending and growing your
              email list — each one machined for tactile, deliberate work.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <article className="surface-parchment tex-grain group h-full rounded-2xl p-7 transition-transform duration-300 hover:-translate-y-1.5">
                {/* brass medallion holding the icon */}
                <div className="brass-plate mb-5 flex h-14 w-14 items-center justify-center rounded-xl">
                  <f.icon
                    className="h-7 w-7 text-leather-900"
                    strokeWidth={2.1}
                  />
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-leather-800 engrave">
                  {f.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-leather-700/90">
                  {f.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

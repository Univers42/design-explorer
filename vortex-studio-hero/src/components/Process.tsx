import { PROCESS, STATS } from "@/data"
import { Reveal } from "./Reveal"

export function Process() {
  return (
    <section id="process" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-14 max-w-2xl">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold">How we work</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-silver-bright sm:text-5xl">
              Direct. Render. Engineer.
            </h2>
          </Reveal>
        </div>

        <div className="perspective-stage grid gap-5 md:grid-cols-3">
          {PROCESS.map((p, i) => (
            <Reveal key={p.no} delay={i * 0.1}>
              <article className="surface-extruded preserve-3d relative h-full overflow-hidden rounded-2xl p-7">
                <span className="font-display text-glow-gold absolute -right-2 -top-4 text-7xl font-bold text-gold/15">
                  {p.no}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold">step {p.no}</span>
                <h3 className="font-display mt-3 text-2xl text-silver-bright">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fog">{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-silver/12 bg-silver/10 md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07}>
              <div className="surface-extruded h-full px-6 py-7 text-center">
                <p className="font-display text-gold-leaf text-3xl font-bold sm:text-4xl">{s.value}</p>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wide text-fog">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

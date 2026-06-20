import { Reveal } from "./Reveal"
import { SECTORS } from "@/data"
import { ArrowUpRight } from "lucide-react"

export function Sectors() {
  return (
    <section id="sectors" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400">
              Where we operate
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-steel-100 sm:text-5xl">
              Four engines of the <span className="gold-text">real economy</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-steel-300">
            Concentrated by design — deep operating expertise in the sectors where physical
            scale and downside protection meet.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {SECTORS.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.08}>
            <article className="panel-3d rake lift stage group relative h-full overflow-hidden rounded-3xl p-6">
              <div className="chip-3d mb-6 grid h-14 w-14 place-items-center rounded-2xl">
                <s.icon className="h-7 w-7 text-gold-400" strokeWidth={1.6} />
              </div>
              <span className="font-display text-2xl font-extrabold gold-text">{s.metric}</span>
              <h3 className="mt-1 font-display text-lg font-bold text-steel-100">{s.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-steel-300">{s.body}</p>
              <ArrowUpRight className="mt-5 h-5 w-5 text-steel-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-400" />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

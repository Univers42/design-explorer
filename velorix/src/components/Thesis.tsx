import { Reveal } from "./Reveal"
import { PILLARS } from "@/data"

export function Thesis() {
  return (
    <section id="thesis" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400">The thesis</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-steel-100 sm:text-5xl">
          Hard assets compound. <span className="gold-text">Paper promises erode.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-steel-300 sm:text-lg">
          For fifteen years we have bought the unglamorous, indispensable infrastructure of
          industry — and operated it relentlessly. Here is what that discipline is built on.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <article className="panel-3d lift stage group h-full rounded-3xl p-7">
              <div className="chip-3d mb-5 grid h-12 w-12 place-items-center rounded-2xl">
                <p.icon className="h-6 w-6 text-gold-400" strokeWidth={1.8} />
              </div>
              <h3 className="font-display text-xl font-bold text-steel-100">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-steel-300">{p.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

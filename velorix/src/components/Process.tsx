import { Reveal } from "./Reveal"
import { PROCESS } from "@/data"

export function Process() {
  return (
    <section id="process" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400">
            How we work
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-steel-100 sm:text-5xl">
            From the factory floor to <span className="gold-text">your portfolio</span>
          </h2>
        </div>
      </Reveal>

      <div className="relative mt-16">
        {/* connecting rail */}
        <div className="absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent lg:block" />

        <div className="grid gap-6 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1}>
              <div className="stage relative flex flex-col items-center text-center">
                <div className="chip-3d lift relative z-10 mb-6 grid h-[6.5rem] w-[6.5rem] place-items-center rounded-full">
                  <p.icon className="h-8 w-8 text-gold-400" strokeWidth={1.6} />
                  <span className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full gold-foil font-mono text-xs font-bold">
                    {p.n}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-steel-100">{p.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-steel-300">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

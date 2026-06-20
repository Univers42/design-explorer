import { FEATURES } from "@/data"
import { FadeUp } from "./FadeUp"

export function Features() {
  return (
    <section id="build" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <span className="grad-brass sk-gloss sk-raised inline-block rounded-full px-4 py-1 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#2a1d09]">
            What We Build
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-foreground sk-engrave sm:text-5xl">
            Instruments for running infrastructure
          </h2>
          <p className="mt-4 text-pretty text-muted">
            Six precision modules, machined into one chassis. Each one turns the
            chaos of distributed systems into something you can read at a glance.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <FadeUp key={f.title} delay={(i % 3) * 0.07}>
              <article className="tex-brushed tex-noise sk-raised sk-gloss group h-full rounded-[1.4rem] border border-black/10 p-6 transition-transform duration-300 hover:-translate-y-1">
                <span className="grad-brass sk-gloss sk-key tex-noise mb-5 inline-grid size-12 place-items-center rounded-2xl text-[#2a1d09]">
                  <f.icon size={22} strokeWidth={2.2} />
                </span>
                <h3 className="font-display text-xl font-bold text-foreground sk-engrave">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{f.body}</p>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

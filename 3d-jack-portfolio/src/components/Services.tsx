import { FadeIn } from "./FadeIn"
import { SERVICES } from "@/data"

export function Services() {
  return (
    <section id="services" className="relative bg-stage-2 py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <FadeIn>
          <p className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-ink-dim">
            <span className="h-px w-10 bg-line-strong" /> Services
          </p>
          <h2 className="silver-text-soft mt-6 max-w-3xl text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
            From a brief to a spinnable hero
          </h2>
        </FadeIn>

        <div className="mt-16 grid gap-px overflow-hidden rounded-stage border border-line bg-line md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <FadeIn key={s.id} delay={i * 0.08}>
              <article className="group h-full bg-stage p-8 transition-colors duration-300 hover:bg-panel md:p-10">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm text-ink-dim">{s.index}</span>
                  <span className="h-2 w-2 rounded-full bg-silver-lo transition-all duration-300 group-hover:scale-150 group-hover:bg-silver-hi" />
                </div>
                <h3 className="mt-8 text-2xl font-semibold text-ink md:text-3xl">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-md font-light leading-relaxed text-ink-dim">
                  {s.desc}
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line px-3 py-1 text-xs uppercase tracking-wider text-ink-dim"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

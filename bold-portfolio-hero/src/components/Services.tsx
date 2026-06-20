import { FadeUp } from "@/components/FadeUp"
import { services } from "@/data"

export function Services() {
  return (
    <section id="services" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <FadeUp>
          <p className="text-xs font-medium uppercase tracking-[0.4em] text-white/80">
            // What I do
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-5xl uppercase leading-[0.9] text-white sm:text-6xl">
            Services built to
            <span className="chromatic"> make brands move</span>
          </h2>
        </FadeUp>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {services.map((s, i) => (
            <FadeUp key={s.n} delay={i * 0.08}>
              <article className="glass iridescent-rim fluid-transition group h-full rounded-3xl p-7 hover:-translate-y-1.5 hover:bg-white/20">
                <div className="flex items-start justify-between">
                  <span className="font-display text-4xl text-white/40 transition-colors duration-500 group-hover:text-white/80">
                    {s.n}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl uppercase tracking-wide text-white">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {s.body}
                </p>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

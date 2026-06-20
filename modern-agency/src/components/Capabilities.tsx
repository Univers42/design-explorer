import { FadeUp } from "./FadeUp"
import { capabilities, process } from "@/data"

export function Capabilities() {
  return (
    <section id="studio" className="relative mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
      <FadeUp className="max-w-2xl">
        <span className="text-sm font-medium uppercase tracking-[0.2em] text-aurora-cyan">
          The studio
        </span>
        <h2 className="mt-4 text-balance text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
          One pod for strategy, design and the code that ships it.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-dim">
          We collapse the distance between idea and interface. No handoffs that
          lose the magic — the people who imagine your product also build it.
        </p>
      </FadeUp>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c, i) => (
          <FadeUp key={c.title} delay={i * 0.06}>
            <article className="ring-aurora group h-full rounded-aurora glass-soft p-7 transition-transform duration-500 hover:-translate-y-1">
              <span className="aurora-cta mb-5 grid size-12 place-items-center rounded-2xl text-white">
                <c.icon className="size-5" />
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-ink">
                {c.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-dim">
                {c.body}
              </p>
            </article>
          </FadeUp>
        ))}
      </div>

      {/* process rail */}
      <div className="mt-20 grid gap-8 lg:grid-cols-3">
        {process.map((p, i) => (
          <FadeUp key={p.step} delay={i * 0.08}>
            <div className="relative pl-6">
              <span className="absolute left-0 top-1 h-full w-px bg-gradient-to-b from-aurora-violet via-aurora-blue to-transparent" />
              <span className="text-sm font-semibold text-aurora-magenta">{p.step}</span>
              <h4 className="mt-2 text-2xl font-medium tracking-tight text-ink">{p.title}</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-dim">{p.body}</p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

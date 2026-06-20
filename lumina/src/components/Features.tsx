import { FEATURES } from "@/data"
import { FadeUp } from "./FadeUp"

export function Features() {
  return (
    <section
      id="features"
      className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-28 px-4 py-20 md:py-28"
    >
      <FadeUp className="mx-auto max-w-2xl text-center">
        <span className="glass glass-sheen inline-block rounded-full px-4 py-1.5 text-xs font-medium text-white/70">
          Why Lumina
        </span>
        <h2 className="mt-5 text-balance text-4xl font-medium tracking-tight text-white md:text-5xl">
          Everything through{" "}
          <span className="gradient-text">a single pane of glass</span>
        </h2>
        <p className="mt-4 text-pretty text-white/65">
          One workspace for the whole signal stack — ingest, understand, decide.
          Built to feel weightless, even at cosmic scale.
        </p>
      </FadeUp>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <FadeUp key={f.title} delay={i * 0.06}>
            <article className="glass glass-sheen glass-hover h-full rounded-3xl p-7">
              <div className="grid size-12 place-items-center rounded-2xl glass-strong glass-sheen text-[var(--color-cyan)]">
                <f.icon className="size-6" />
              </div>
              <h3 className="mt-5 text-lg font-medium text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {f.desc}
              </p>
            </article>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

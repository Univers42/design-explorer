import { FadeUp } from "@/components/FadeUp"
import { CAPABILITIES } from "@/data"

export function Capabilities() {
  return (
    <section id="capabilities" className="relative z-10 mx-auto max-w-6xl px-4 py-24 md:py-32">
      <FadeUp className="mx-auto max-w-2xl text-center">
        <span className="font-[var(--font-mono)] text-xs uppercase tracking-[0.22em] text-[var(--color-ai-soft)]">
          // capabilities
        </span>
        <h2 className="mt-4 font-[var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-5xl">
          A talent agent that{" "}
          <span className="cc-grad-ai">thinks in graphs</span>
        </h2>
        <p className="mt-4 text-[var(--color-ink-dim)]">
          Conversational in, structured out. Ask in plain language; CoderCrest
          answers with explainable, living skill intelligence.
        </p>
      </FadeUp>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CAPABILITIES.map((c, i) => (
          <FadeUp key={c.title} delay={i * 0.06}>
            <article className="cc-card cc-card-accent cc-shimmer group h-full p-6 transition-colors hover:border-[var(--color-ai)]/40">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-xl bg-[var(--color-ai)]/12 text-[var(--color-ai-soft)] ring-1 ring-[var(--color-ai)]/30 transition-transform group-hover:scale-110">
                  <c.icon className="size-5" />
                </span>
                <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[var(--color-ink-mute)]">
                  {c.tag}
                </span>
              </div>
              <h3 className="mt-5 font-[var(--font-display)] text-lg font-semibold text-[var(--color-ink)]">
                {c.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-dim)]">
                {c.body}
              </p>
            </article>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

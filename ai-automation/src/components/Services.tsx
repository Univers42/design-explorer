import { FadeUp } from "./FadeUp"
import { SERVICES } from "@/data"

/** Section 3 — the offering, rendered as a grid of AI-Native "context cards". */
export function Services() {
  return (
    <section id="offering" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <FadeUp>
              <span className="mono-eyebrow">// offering · 006 capabilities</span>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="mt-4 max-w-2xl text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.05] tracking-[-0.02em] text-[--color-ink]">
                Everything an agent needs to run your operations
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.16}>
            <p className="max-w-xs text-sm leading-relaxed text-[--color-muted]">
              Each capability is composable. Start with one flow, then let your
              agent reach across the rest.
            </p>
          </FadeUp>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <FadeUp key={s.tag} delay={0.05 + (i % 3) * 0.08}>
              <article className="context-card group h-full p-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[--color-ai-soft] text-[--color-ai-2] transition-colors group-hover:bg-[--color-ai] group-hover:text-white">
                    <s.icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[--color-faint]">
                    {s.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-[-0.01em] text-[--color-ink]">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[--color-muted]">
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

import { Check } from "lucide-react"
import { PRICING } from "@/data"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="relative z-10 mx-auto max-w-6xl px-4 py-24 md:py-32">
      <FadeUp className="mx-auto max-w-2xl text-center">
        <span className="font-[var(--font-mono)] text-xs uppercase tracking-[0.22em] text-[var(--color-ai-soft)]">
          // pricing
        </span>
        <h2 className="mt-4 font-[var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-5xl">
          Start free. <span className="cc-grad-ai">Scale with the agent.</span>
        </h2>
        <p className="mt-4 text-[var(--color-ink-dim)]">
          Per-seat, no surprises. Move up when the talent graph starts running
          your planning meetings.
        </p>
      </FadeUp>

      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        {PRICING.map((p, i) => (
          <FadeUp key={p.name} delay={i * 0.07}>
            <div
              className={cn(
                "cc-card relative flex h-full flex-col p-7",
                p.featured &&
                  "ring-1 ring-[var(--color-ai)]/50 shadow-[0_30px_80px_-30px_rgba(99,102,241,0.55)]"
              )}
            >
              {p.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-[var(--color-ai)] px-3 py-1 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.14em] text-white">
                  most chosen
                </span>
              )}
              <h3 className="font-[var(--font-display)] text-xl font-semibold text-[var(--color-ink)]">
                {p.name}
              </h3>
              <p className="mt-1 text-sm text-[var(--color-ink-dim)]">{p.blurb}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-[var(--font-display)] text-4xl font-semibold text-[var(--color-ink)]">
                  {p.price}
                </span>
                <span className="text-sm text-[var(--color-ink-mute)]">{p.period}</span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--color-ink-dim)]">
                    <Check className="mt-0.5 size-4 shrink-0 text-[var(--color-ok-soft)]" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={cn(
                  "mt-7 cursor-pointer rounded-[10px] py-2.5 text-center text-sm font-medium transition-all",
                  p.featured
                    ? "cc-cta text-white"
                    : "border border-[var(--color-line)] bg-[var(--color-surface-2)] text-[var(--color-ink)] hover:border-[var(--color-ai)]/40"
                )}
              >
                {p.cta}
              </a>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

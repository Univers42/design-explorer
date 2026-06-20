import { Check } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { pricing } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <FadeUp className="mx-auto max-w-2xl text-center">
        <span className="glass inline-flex rounded-full px-3.5 py-1 text-xs font-medium text-[var(--color-system-mint)]">
          Pricing
        </span>
        <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-5xl">
          Plans that scale to orbit
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-dim)]">
          Start free in the browser, then move into spatial when your
          constellation is ready.
        </p>
      </FadeUp>

      <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
        {pricing.map((p, i) => (
          <FadeUp key={p.name} delay={i * 0.08} className="h-full">
            <div
              className={cn(
                "glass gaze relative flex h-full flex-col rounded-[var(--radius-window)] p-7",
                p.featured && "glass-strong glass-sheen lg:-translate-y-3"
              )}
              style={
                p.featured
                  ? { boxShadow: "0 24px 80px rgba(46,139,255,0.30), inset 0 1px 0 rgba(255,255,255,0.28)" }
                  : undefined
              }
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--color-system-blue)] px-3.5 py-1 text-[11px] font-semibold text-white glow-blue">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                {p.name}
              </h3>
              <p className="mt-2 text-sm text-[var(--color-ink-dim)]">{p.desc}</p>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-4xl font-semibold text-[var(--color-ink)]">
                  {p.price}
                </span>
                <span className="pb-1 text-sm text-[var(--color-ink-faint)]">
                  {p.period}
                </span>
              </div>
              <div className="divider-glow my-6" />
              <ul className="flex flex-1 flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--color-ink-dim)]">
                    <Check className="mt-0.5 size-4 shrink-0 text-[var(--color-system-cyan)]" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => go("#contact")}
                className={cn(
                  "mt-7 w-full cursor-pointer rounded-full px-5 py-3 text-sm font-semibold transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]",
                  p.featured
                    ? "bg-[var(--color-system-blue)] text-white glow-blue"
                    : "glass text-[var(--color-ink)]"
                )}
              >
                {p.cta}
              </button>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

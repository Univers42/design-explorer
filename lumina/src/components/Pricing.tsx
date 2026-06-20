import { useState } from "react"
import { Check } from "lucide-react"
import { PRICING } from "@/data"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

export function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <section
      id="pricing"
      className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-28 px-4 py-20 md:py-28"
    >
      <FadeUp className="mx-auto max-w-2xl text-center">
        <span className="glass glass-sheen inline-block rounded-full px-4 py-1.5 text-xs font-medium text-white/70">
          Pricing
        </span>
        <h2 className="mt-5 text-balance text-4xl font-medium tracking-tight text-white md:text-5xl">
          Clear pricing, <span className="gradient-text">cosmic value</span>
        </h2>

        {/* billing toggle */}
        <div className="mt-7 inline-flex items-center gap-3">
          <span
            className={cn(
              "text-sm transition-colors",
              !annual ? "text-white" : "text-white/50"
            )}
          >
            Monthly
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={annual}
            aria-label="Toggle annual billing"
            onClick={() => setAnnual((a) => !a)}
            className="glass relative h-7 w-14 cursor-pointer rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <span
              className={cn(
                "absolute top-1 size-5 rounded-full bg-white shadow transition-transform duration-300",
                annual ? "translate-x-8" : "translate-x-1"
              )}
            />
          </button>
          <span
            className={cn(
              "text-sm transition-colors",
              annual ? "text-white" : "text-white/50"
            )}
          >
            Annual{" "}
            <span className="text-[var(--color-aqua)]">save 20%</span>
          </span>
        </div>
      </FadeUp>

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {PRICING.map((p, i) => {
          const numeric = p.price.startsWith("$") && p.price !== "$0"
          const monthly = numeric ? Number(p.price.replace("$", "")) : null
          const shown =
            monthly !== null
              ? annual
                ? `$${Math.round(monthly * 0.8)}`
                : `$${monthly}`
              : p.price
          return (
            <FadeUp key={p.name} delay={i * 0.08} className="h-full">
              <article
                className={cn(
                  "relative h-full overflow-hidden rounded-[1.75rem] p-7 glass-sheen",
                  p.featured
                    ? "glass-strong ring-1 ring-white/30 shadow-[0_0_70px_rgba(139,108,255,0.35)]"
                    : "glass glass-hover"
                )}
              >
                {p.featured && (
                  <span className="absolute right-5 top-5 rounded-full bg-gradient-to-r from-[var(--color-violet)] to-[var(--color-cyan)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-medium text-white">{p.name}</h3>
                <p className="mt-1 text-sm text-white/60">{p.blurb}</p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="text-4xl font-medium text-white">
                    {shown}
                  </span>
                  {p.period && (
                    <span className="pb-1 text-sm text-white/50">
                      {p.period}
                    </span>
                  )}
                </div>

                <a
                  href="#contact"
                  className={cn(
                    "mt-6 block cursor-pointer rounded-2xl px-5 py-3 text-center text-sm font-medium transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
                    p.featured
                      ? "bg-white text-[#0a0f24] hover:bg-white/90"
                      : "glass-strong glass-sheen text-white"
                  )}
                >
                  {p.cta}
                </a>

                <ul className="mt-7 space-y-3">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-white/75"
                    >
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full glass text-[var(--color-aqua)]">
                        <Check className="size-3" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}

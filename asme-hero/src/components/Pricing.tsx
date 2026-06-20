import { useState } from "react"
import { Check } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"

const tiers = [
  {
    name: "Curious",
    monthly: 0,
    yearly: 0,
    tagline: "For exploring the aurora.",
    features: ["Daily curated feed", "5 collections", "Web access", "Community"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Explorer",
    monthly: 12,
    yearly: 9,
    tagline: "For the daily wanderer.",
    features: [
      "Everything in Curious",
      "Unlimited collections",
      "Semantic search",
      "Mobile + inbox sync",
      "Quiet smart alerts",
    ],
    cta: "Choose Explorer",
    featured: true,
  },
  {
    name: "Studio",
    monthly: 29,
    yearly: 24,
    tagline: "For teams of the curious.",
    features: [
      "Everything in Explorer",
      "Shared team collections",
      "API access",
      "Priority support",
      "Custom aurora themes",
    ],
    cta: "Choose Studio",
    featured: false,
  },
]

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section
      id="pricing"
      className="relative mx-auto max-w-6xl px-6 py-28 md:py-36"
    >
      <FadeUp className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora-magenta">
          Pricing
        </span>
        <h2 className="font-display mt-4 text-4xl leading-tight md:text-5xl">
          Pick your <span className="text-aurora italic">orbit</span>
        </h2>
        <div className="mt-8 inline-flex items-center gap-3">
          <span
            className={cn(
              "text-sm",
              !yearly ? "text-white" : "text-muted-foreground"
            )}
          >
            Monthly
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={yearly}
            aria-label="Toggle yearly billing"
            onClick={() => setYearly((v) => !v)}
            className="liquid-glass relative h-7 w-12 cursor-pointer rounded-full"
          >
            <span
              className={cn(
                "absolute top-1 size-5 rounded-full bg-gradient-to-br from-aurora-cyan to-aurora-violet transition-all",
                yearly ? "left-6" : "left-1"
              )}
            />
          </button>
          <span
            className={cn(
              "text-sm",
              yearly ? "text-white" : "text-muted-foreground"
            )}
          >
            Yearly
            <span className="ml-1.5 rounded-full bg-aurora-green/15 px-2 py-0.5 text-xs text-aurora-green">
              -25%
            </span>
          </span>
        </div>
      </FadeUp>

      <div className="mt-16 grid gap-5 lg:grid-cols-3">
        {tiers.map((t, i) => {
          const price = yearly ? t.yearly : t.monthly
          return (
            <FadeUp key={t.name} delay={i * 0.08}>
              <div
                className={cn(
                  "liquid-glass relative h-full rounded-3xl p-8",
                  t.featured && "iridescent"
                )}
              >
                {t.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-aurora-violet to-aurora-magenta px-4 py-1 text-xs font-semibold text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-xl font-semibold text-white">{t.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t.tagline}
                </p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-5xl text-white">
                    ${price}
                  </span>
                  <span className="mb-1.5 text-sm text-muted-foreground">
                    /mo
                  </span>
                </div>
                <ul className="mt-7 space-y-3">
                  {t.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-sm text-white/85"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-aurora-cyan"
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#subscribe"
                  className={cn(
                    "mt-8 block cursor-pointer rounded-full py-3 text-center text-sm font-semibold transition-all",
                    t.featured
                      ? "bg-gradient-to-r from-aurora-cyan via-aurora-violet to-aurora-magenta text-white hover:opacity-90"
                      : "liquid-glass text-white hover:bg-white/[0.06]"
                  )}
                >
                  {t.cta}
                </a>
              </div>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}

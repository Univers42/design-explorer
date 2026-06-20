import { useState } from "react"
import { Check } from "lucide-react"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "Apprentice",
    monthly: 0,
    yearly: 0,
    blurb: "For side projects and learning.",
    features: ["3 loaders", "MIT license", "CSS variable theming", "Community support"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Craftsman",
    monthly: 12,
    yearly: 9,
    blurb: "For shipping products with polish.",
    features: [
      "All 28 loaders",
      "Brass + chrome + slate themes",
      "Figma source files",
      "Priority email support",
      "Lifetime updates",
    ],
    cta: "Get Craftsman",
    featured: true,
  },
  {
    name: "Workshop",
    monthly: 39,
    yearly: 31,
    blurb: "For teams and agencies.",
    features: [
      "Everything in Craftsman",
      "Unlimited team seats",
      "White-label rights",
      "Custom material commissions",
      "Slack support channel",
    ],
    cta: "Talk to us",
    featured: false,
  },
]

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="px-3 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 text-center">
            <span className="brushed inset-well mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-leather-dark">
              Pricing
            </span>
            <h2 className="emboss-brass font-serif text-4xl italic text-brass-light md:text-6xl">
              Own the workshop
            </h2>

            {/* Tactile toggle switch */}
            <div className="mt-8 inline-flex items-center gap-3">
              <span className="text-sm font-medium text-parchment/70">Monthly</span>
              <button
                onClick={() => setYearly((v) => !v)}
                className="brushed inset-well tactile relative h-9 w-16 cursor-pointer rounded-full"
                role="switch"
                aria-checked={yearly}
                aria-label="Toggle yearly billing"
              >
                <span
                  className={cn(
                    "brass bevel-brass absolute top-1 h-7 w-7 rounded-full transition-all duration-300",
                    yearly ? "left-8" : "left-1"
                  )}
                />
              </button>
              <span className="text-sm font-medium text-parchment/70">
                Yearly
                <span className="ml-1.5 rounded-full bg-felt px-2 py-0.5 text-[10px] font-bold text-brass-light">
                  -25%
                </span>
              </span>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  "raise relative flex h-full flex-col rounded-tactile p-7",
                  p.featured ? "brass bevel-brass" : "leather grain stitch"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-walnut px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brass-light">
                    Most loved
                  </span>
                )}
                <h3
                  className={cn(
                    "font-serif text-2xl italic",
                    p.featured ? "text-walnut engrave-light" : "emboss-brass text-brass-light"
                  )}
                >
                  {p.name}
                </h3>
                <p className={cn("mt-1 text-sm", p.featured ? "text-leather-dark" : "text-parchment/70")}>
                  {p.blurb}
                </p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span
                    className={cn(
                      "font-mono text-5xl font-black tabular-nums",
                      p.featured ? "text-walnut engrave-light" : "emboss-brass text-brass-light"
                    )}
                  >
                    ${yearly ? p.yearly : p.monthly}
                  </span>
                  <span className={cn("text-sm", p.featured ? "text-leather-dark" : "text-parchment/60")}>
                    /mo
                  </span>
                </div>

                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className={cn(
                        "flex items-start gap-2 text-sm",
                        p.featured ? "text-leather-dark" : "text-parchment/80"
                      )}
                    >
                      <Check
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          p.featured ? "text-walnut" : "text-brass"
                        )}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() =>
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className={cn(
                    "tactile mt-7 cursor-pointer rounded-xl px-5 py-3 text-sm font-bold engrave-light",
                    p.featured
                      ? "leather grain raise text-brass-light"
                      : "brass bevel-brass text-walnut"
                  )}
                >
                  {p.cta}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

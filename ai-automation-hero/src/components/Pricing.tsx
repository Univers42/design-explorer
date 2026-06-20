import { useState } from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { BlurIn, PopIn } from "./Reveal"
import { HalfCircle } from "./Shapes"

type Plan = {
  name: string
  monthly: number
  yearly: number
  blurb: string
  features: string[]
  bg: string
  featured?: boolean
}

const plans: Plan[] = [
  {
    name: "Starter",
    monthly: 0,
    yearly: 0,
    blurb: "For solo operators testing the waters.",
    features: ["3 active workflows", "1 AI agent", "100 runs / mo", "Community support"],
    bg: "bg-teal",
  },
  {
    name: "Hero",
    monthly: 39,
    yearly: 31,
    blurb: "For teams ready to kill the busywork.",
    features: [
      "Unlimited workflows",
      "10 AI agents",
      "25k runs / mo",
      "300+ integrations",
      "Priority support",
    ],
    bg: "bg-yellow",
    featured: true,
  },
  {
    name: "Scale",
    monthly: 99,
    yearly: 82,
    blurb: "For orgs running on autopilot.",
    features: [
      "Everything in Hero",
      "Unlimited agents",
      "SSO + audit logs",
      "EU data residency",
      "Dedicated CSM",
    ],
    bg: "bg-pink",
  },
]

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="relative px-4 py-24 lg:px-8">
      <HalfCircle className="absolute left-8 top-16 hidden rotate-180 lg:block" size={90} color="#9b5de5" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col items-center gap-5 text-center">
          <BlurIn>
            <span className="inline-flex items-center gap-2 rounded-full bg-pink px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-ink mBorder-2">
              Pricing
            </span>
          </BlurIn>
          <BlurIn delay={0.08}>
            <h2 className="font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl">
              Plans that pay for themselves
            </h2>
          </BlurIn>

          {/* working billing toggle */}
          <BlurIn delay={0.16}>
            <div
              role="group"
              aria-label="Billing period"
              className="inline-flex items-center gap-1 rounded-full bg-card p-1 mBorder-2 mShadow-sm"
            >
              <button
                type="button"
                onClick={() => setYearly(false)}
                aria-pressed={!yearly}
                className={cn(
                  "cursor-pointer rounded-full px-4 py-2 text-sm font-extrabold text-ink transition-colors",
                  !yearly ? "bg-blue text-background" : "hover:bg-muted"
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setYearly(true)}
                aria-pressed={yearly}
                className={cn(
                  "cursor-pointer rounded-full px-4 py-2 text-sm font-extrabold text-ink transition-colors",
                  yearly ? "bg-blue text-background" : "hover:bg-muted"
                )}
              >
                Yearly
                <span className="ml-1 rounded-full bg-yellow px-2 py-0.5 text-[10px] text-ink mBorder-2">-20%</span>
              </button>
            </div>
          </BlurIn>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly
            return (
              <PopIn key={p.name} delay={i * 0.08} rotate={p.featured ? 0 : i % 2 === 0 ? -1.5 : 1.5}>
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-2xl bg-card p-7 mBorder",
                    p.featured ? "mShadow-lg lg:-translate-y-3" : "mShadow"
                  )}
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-pink px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-ink mBorder-2">
                      Most popular
                    </span>
                  )}
                  <div className={cn("mb-4 inline-flex w-fit rounded-xl px-3 py-1 font-display text-lg font-bold text-ink mBorder-2", p.bg)}>
                    {p.name}
                  </div>
                  <p className="mb-5 text-sm font-semibold text-muted-foreground">{p.blurb}</p>
                  <div className="mb-6 flex items-end gap-1">
                    <span className="font-display text-5xl font-bold text-ink">${price}</span>
                    <span className="mb-1.5 font-mono text-xs font-bold text-muted-foreground">/mo</span>
                  </div>
                  <ul className="mb-7 flex flex-col gap-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm font-bold text-ink">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-teal mBorder-2">
                          <Check className="h-3 w-3" strokeWidth={3.5} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={cn(
                      "mPress mt-auto inline-flex cursor-pointer items-center justify-center rounded-xl px-5 py-3 text-base font-extrabold text-ink mBorder-2 mShadow-sm",
                      p.featured ? "bg-yellow" : "bg-background"
                    )}
                  >
                    {price === 0 ? "Start free" : "Get started"}
                  </a>
                </div>
              </PopIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}

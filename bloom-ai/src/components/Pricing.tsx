import { useState } from "react"
import { Check, Sparkles } from "lucide-react"
import { Reveal } from "./Reveal"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "Sprout",
    blurb: "For curious hobbyists growing their first ideas.",
    monthly: 0,
    yearly: 0,
    tint: "clay-mint",
    cta: "Start free",
    features: ["20 AI designs / month", "2D arrangements", "Community gallery", "Basic care plans"],
    featured: false,
  },
  {
    name: "Bloom",
    blurb: "For makers who design every day with a friendly co-pilot.",
    monthly: 14,
    yearly: 140,
    tint: "clay-grape",
    cta: "Try Bloom",
    features: [
      "Unlimited AI designs",
      "3D sculpting & export",
      "Growth archive + history",
      "Color companion",
      "Priority assistant",
    ],
    featured: true,
  },
  {
    name: "Greenhouse",
    blurb: "For studios and teams cultivating at scale.",
    monthly: 39,
    yearly: 390,
    tint: "clay-peach",
    cta: "Talk to us",
    features: ["Everything in Bloom", "Team archive & roles", "Brand palettes", "API access", "Onboarding help"],
    featured: false,
  },
]

export function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <span className="clay-pill mb-4 inline-block px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-widest text-[color:var(--color-bubble)]">
            Pricing
          </span>
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">
            Pick a plan that{" "}
            <span className="italic text-grad">grows with you</span>
          </h2>
        </Reveal>

        <Reveal className="mb-12 flex justify-center">
          <div className="clay-well inline-flex items-center gap-1 rounded-full p-1.5">
            {(["Monthly", "Yearly"] as const).map((label, idx) => {
              const active = (idx === 1) === yearly
              return (
                <button
                  key={label}
                  onClick={() => setYearly(idx === 1)}
                  className={cn(
                    "cursor-pointer rounded-full px-5 py-2 font-display text-sm font-semibold transition-all",
                    active
                      ? "clay-grape text-white"
                      : "text-[color:var(--color-ink-soft)] hover:text-[color:var(--color-grape)]"
                  )}
                >
                  {label}
                  {label === "Yearly" && (
                    <span className="ml-1.5 text-xs opacity-90">save 17%</span>
                  )}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => {
            const price = yearly ? plan.yearly : plan.monthly
            const suffix = price === 0 ? "" : yearly ? "/yr" : "/mo"
            return (
              <Reveal key={plan.name} delay={i * 0.07}>
                <article
                  className={cn(
                    "clay clay-press relative flex h-full flex-col p-8",
                    plan.featured && "lg:-translate-y-3 lg:scale-[1.03]"
                  )}
                >
                  {plan.featured && (
                    <span className="clay-bubble absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full px-4 py-1 font-display text-xs font-semibold text-white">
                      <Sparkles className="size-3.5" /> Most loved
                    </span>
                  )}
                  <span
                    className={`clay-tint ${plan.tint} mb-4 inline-flex w-fit rounded-2xl px-4 py-1.5 font-display text-sm font-bold text-[color:var(--color-ink)]`}
                  >
                    {plan.name}
                  </span>
                  <p className="text-[color:var(--color-ink-soft)]">{plan.blurb}</p>
                  <div className="mt-5 flex items-end gap-1">
                    <span className="font-display text-5xl font-bold text-[color:var(--color-ink)]">
                      ${price}
                    </span>
                    <span className="mb-2 text-[color:var(--color-ink-soft)]">{suffix || "forever"}</span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full clay-tint clay-mint">
                          <Check className="size-3.5 text-[color:var(--color-ink)]" />
                        </span>
                        <span className="text-[color:var(--color-ink-soft)]">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.featured ? "grape" : "light"}
                    className="mt-8 w-full"
                    onClick={() =>
                      document.querySelector("#cta")?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    {plan.cta}
                  </Button>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

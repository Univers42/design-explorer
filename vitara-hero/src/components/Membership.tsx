import { useState } from "react"
import { Check } from "lucide-react"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "Essential",
    monthly: 0,
    yearly: 0,
    blurb: "Start understanding your health.",
    features: ["AI symptom triage", "Lab insight (3/mo)", "Weekly wellness tips", "Community access"],
    featured: false,
  },
  {
    name: "Proactive",
    monthly: 24,
    yearly: 19,
    blurb: "Continuous, personalized prevention.",
    features: [
      "Everything in Essential",
      "Continuous vitals sync",
      "Personalized weekly plans",
      "Unlimited lab insight",
      "Priority MedAI chat",
    ],
    featured: true,
  },
  {
    name: "Concierge",
    monthly: 59,
    yearly: 49,
    blurb: "A care team, on demand.",
    features: [
      "Everything in Proactive",
      "Dedicated care concierge",
      "Clinician video visits",
      "Family (up to 5)",
    ],
    featured: false,
  },
]

export function Membership() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="membership" className="px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-10 flex flex-col items-center text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-soft-green">
              Membership
            </p>
            <h2 className="font-serif text-3xl font-bold leading-[1.05] text-ink md:text-5xl">
              Care that scales with you
            </h2>

            {/* Billing toggle — soft inset track + raised knob */}
            <div className="soft-inset mt-8 inline-flex items-center gap-1 rounded-full p-1.5">
              {(["Monthly", "Yearly"] as const).map((label) => {
                const active = (label === "Yearly") === yearly
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setYearly(label === "Yearly")}
                    className={cn(
                      "cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-soft",
                      active ? "soft-raised-sm text-ink" : "text-ink-mute hover:text-ink"
                    )}
                  >
                    {label}
                    {label === "Yearly" && (
                      <span className="ml-1.5 text-xs font-bold text-soft-green">-20%</span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly
            return (
              <Reveal key={p.name} delay={i * 0.06}>
                <article
                  className={cn(
                    "relative h-full rounded-[1.75rem] p-8 transition-soft hover:-translate-y-1",
                    p.featured ? "soft-raised" : "soft-flat"
                  )}
                  style={
                    p.featured
                      ? { outline: "2px solid var(--color-soft-green)", outlineOffset: "-2px" }
                      : undefined
                  }
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-soft-green px-3 py-1 text-xs font-bold text-white">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-serif text-xl font-bold text-ink">{p.name}</h3>
                  <p className="mt-1 text-sm text-ink-mute">{p.blurb}</p>
                  <div className="mt-5 flex items-end gap-1">
                    <span className="font-serif text-5xl font-bold text-ink">
                      ${price}
                    </span>
                    <span className="mb-1.5 text-sm text-ink-mute">/mo</span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[15px] text-ink-soft">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full soft-raised-sm">
                          <Check className="size-3 text-soft-green" strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={cn(
                      "soft-press mt-8 block cursor-pointer rounded-2xl py-3.5 text-center text-sm font-semibold transition-soft hover:brightness-110",
                      p.featured ? "text-white" : "soft-raised-sm text-ink"
                    )}
                    style={
                      p.featured
                        ? { background: "linear-gradient(145deg,#46ad86,#368c6b)" }
                        : undefined
                    }
                  >
                    {price === 0 ? "Start free" : `Choose ${p.name}`}
                  </a>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

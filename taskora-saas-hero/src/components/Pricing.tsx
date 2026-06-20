import { useState } from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "Solo",
    monthly: 0,
    yearly: 0,
    blurb: "For individuals organizing their own work.",
    features: ["Up to 3 projects", "Personal boards", "Basic deadlines", "Community support"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Team",
    monthly: 12,
    yearly: 9,
    blurb: "For teams that need clarity at scale.",
    features: [
      "Unlimited projects",
      "Workflow automation",
      "Deadline engine",
      "Clear analytics",
      "Priority support",
    ],
    cta: "Book a demo",
    featured: true,
  },
  {
    name: "Enterprise",
    monthly: 28,
    yearly: 22,
    blurb: "For organizations with strict requirements.",
    features: ["SSO & SCIM", "SOC 2 Type II", "Granular roles", "Dedicated CSM", "99.99% SLA"],
    cta: "Contact sales",
    featured: false,
  },
]

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 border-b border-ink pb-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <span className="label text-accent">04 — Pricing</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-swiss sm:text-4xl md:text-5xl">
              Honest pricing. No fine print.
            </h2>
          </div>
          <div className="md:col-span-4 md:justify-self-end">
            {/* Sharp toggle */}
            <div className="inline-flex border border-ink">
              {(["Monthly", "Yearly"] as const).map((opt) => {
                const active = (opt === "Yearly") === yearly
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setYearly(opt === "Yearly")}
                    className={cn(
                      "label cursor-pointer px-4 py-2.5 transition-colors",
                      active ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-ink/5"
                    )}
                  >
                    {opt}
                    {opt === "Yearly" && (
                      <span className={cn("ml-1.5", active ? "text-accent" : "text-mute")}>
                        −25%
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px border border-hair bg-hair lg:grid-cols-3">
          {PLANS.map((p) => {
            const price = yearly ? p.yearly : p.monthly
            return (
              <div
                key={p.name}
                className={cn(
                  "flex flex-col p-8",
                  p.featured ? "ink-panel" : "bg-paper"
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold tracking-swiss">{p.name}</h3>
                  {p.featured && (
                    <span className="label bg-accent px-2 py-1 text-white">
                      Most picked
                    </span>
                  )}
                </div>
                <p
                  className={cn(
                    "mt-2 text-sm",
                    p.featured ? "text-white/60" : "text-mute"
                  )}
                >
                  {p.blurb}
                </p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tracking-swiss">${price}</span>
                  <span
                    className={cn(
                      "label",
                      p.featured ? "text-white/50" : "text-mute"
                    )}
                  >
                    /user/mo
                  </span>
                </div>

                <ul className="mt-7 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          p.featured ? "text-accent" : "text-ink"
                        )}
                      />
                      <span className={p.featured ? "text-white/85" : "text-ink-2"}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-8 inline-flex cursor-pointer items-center justify-center px-6 py-3.5 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5",
                    p.featured
                      ? "bg-accent text-white hover:shadow-[6px_6px_0_0_#ffffff]"
                      : "bg-ink text-paper hover:shadow-[6px_6px_0_0_#e8401e]"
                  )}
                >
                  {p.cta}
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import { useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "Starter",
    monthly: 0,
    yearly: 0,
    blurb: "For individuals getting started.",
    features: ["3 automations", "1 workspace", "Community support", "100 runs / mo"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Pro",
    monthly: 24,
    yearly: 19,
    blurb: "For teams that ship daily.",
    features: [
      "Unlimited automations",
      "5 workspaces",
      "Priority support",
      "50k runs / mo",
      "Advanced analytics",
    ],
    cta: "Begin free trial",
    featured: true,
  },
  {
    name: "Scale",
    monthly: 79,
    yearly: 64,
    blurb: "For organisations at scale.",
    features: ["Everything in Pro", "SSO + SCIM", "Audit logs", "Unlimited runs", "Dedicated CSM"],
    cta: "Contact sales",
    featured: false,
  },
]

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-mono-label text-[11px] text-ai">Pricing</span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Simple, scales with you
          </h2>

          {/* Billing toggle — spring switch + animated "save" pill */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-border bg-white p-1.5">
            <button
              onClick={() => setYearly(false)}
              className={cn(
                "press cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium",
                !yearly ? "bg-primary text-white" : "text-zinc-600"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                "press flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium",
                yearly ? "bg-primary text-white" : "text-zinc-600"
              )}
            >
              Yearly
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors",
                  yearly ? "bg-success/25 text-success" : "bg-success/15 text-success"
                )}
              >
                -20%
              </span>
            </button>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly
            return (
              <Reveal key={p.name} delay={i * 70}>
                <div
                  className={cn(
                    "press group relative flex h-full flex-col rounded-3xl border bg-white p-7 hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.4)]",
                    p.featured
                      ? "border-ai shadow-[0_24px_60px_-30px_rgba(99,102,241,0.5)]"
                      : "border-border"
                  )}
                >
                  {p.featured && (
                    <span className="font-mono-label absolute -top-2.5 left-7 rounded-full bg-ai px-3 py-1 text-[10px] text-white">
                      Most popular
                    </span>
                  )}
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm text-zinc-500">{p.blurb}</p>
                  <div className="mt-5 flex items-end gap-1">
                    <span className="text-5xl font-semibold tracking-tight tabular-nums">
                      ${price}
                    </span>
                    <span className="mb-1.5 text-sm text-zinc-500">/mo</span>
                  </div>
                  <ul className="mt-6 space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm">
                        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                          <Check className="size-3" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 pt-1">
                    <Button
                      variant={p.featured ? "ai" : "outline"}
                      className="w-full"
                      onClick={() =>
                        document
                          .querySelector("#contact")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                    >
                      {p.cta}
                    </Button>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

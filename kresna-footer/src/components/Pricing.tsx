import { useState } from "react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const go = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })

const plans = [
  {
    name: "Starter",
    monthly: 0,
    yearly: 0,
    blurb: "For solo founders testing the waters.",
    color: "bg-white",
    cta: "Start free",
    variant: "white" as const,
    features: ["1 seat", "500 enriched leads / mo", "AI follow-ups", "Email + Slack"],
  },
  {
    name: "Growth",
    monthly: 49,
    yearly: 39,
    blurb: "For teams scaling outbound seriously.",
    color: "bg-pop-yellow",
    cta: "Start free trial",
    variant: "blue" as const,
    featured: true,
    features: [
      "Up to 10 seats",
      "10k enriched leads / mo",
      "Smart sequencing + routing",
      "Live forecasting",
      "All integrations",
    ],
  },
  {
    name: "Scale",
    monthly: 129,
    yearly: 99,
    blurb: "For revenue orgs that live in pipeline.",
    color: "bg-pop-cyan",
    cta: "Talk to sales",
    variant: "dark" as const,
    features: [
      "Unlimited seats",
      "Unlimited enrichment",
      "Custom AI playbooks",
      "SSO + audit logs",
      "Dedicated CSM",
    ],
  },
]

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="px-3 py-20 sm:px-5 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="nb-tag bg-pop-pink">// Pricing</span>
              <h2 className="mt-5 max-w-xl text-4xl sm:text-5xl">
                Pay for pipeline, <span className="hand text-pop-blue">not seats.</span>
              </h2>
            </div>

            {/* brutal toggle */}
            <div className="inline-flex items-center gap-2 border-[3px] border-ink bg-paper-2 p-1.5 shadow-[4px_4px_0_0_#0e1014]">
              <button
                onClick={() => setYearly(false)}
                aria-pressed={!yearly}
                className={`cursor-pointer px-4 py-2 text-sm font-700 transition-colors ${
                  !yearly ? "bg-ink text-pop-yellow" : "text-ink"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setYearly(true)}
                aria-pressed={yearly}
                className={`cursor-pointer px-4 py-2 text-sm font-700 transition-colors ${
                  yearly ? "bg-ink text-pop-yellow" : "text-ink"
                }`}
              >
                Yearly
                <span className="ml-1.5 hidden border-2 border-ink bg-pop-lime px-1.5 py-0.5 text-[10px] sm:inline">
                  -20%
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly
            return (
              <Reveal key={p.name} delay={i * 0.06}>
                <div
                  className={`relative flex h-full flex-col border-[3px] border-ink ${p.color} p-7 ${
                    p.featured
                      ? "shadow-[10px_10px_0_0_#0e1014] lg:-translate-y-3"
                      : "shadow-[6px_6px_0_0_#0e1014]"
                  }`}
                >
                  {p.featured && (
                    <span className="absolute -top-4 right-6 -rotate-3 border-[3px] border-ink bg-pop-red px-3 py-1 text-xs font-700 text-white shadow-[3px_3px_0_0_#0e1014]">
                      MOST POPULAR
                    </span>
                  )}
                  <h3 className="text-2xl font-700">{p.name}</h3>
                  <p className="mt-1 text-sm font-500 text-ink/75">{p.blurb}</p>

                  <div className="mt-5 flex items-end gap-1">
                    <span className="text-5xl font-700 tracking-tight">${price}</span>
                    <span className="mb-1.5 text-sm font-600 text-ink/70">
                      {price === 0 ? "forever" : "/ seat / mo"}
                    </span>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm font-600">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center border-2 border-ink bg-ink text-white">
                          <Check className="size-3.5" strokeWidth={4} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={p.variant}
                    className="mt-7 w-full"
                    onClick={() => go("#contact")}
                  >
                    {p.cta}
                  </Button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

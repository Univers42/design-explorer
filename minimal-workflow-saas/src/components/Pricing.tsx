import { useState } from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { Reveal } from "./Reveal"

const PLANS = [
  {
    name: "Solo",
    monthly: 0,
    yearly: 0,
    blurb: "For the one-person workflow.",
    features: ["3 playbooks", "Auto-written manuals", "Community support"],
    span: "",
    featured: false,
  },
  {
    name: "Team",
    monthly: 19,
    yearly: 15,
    blurb: "For squads shipping daily.",
    features: [
      "Unlimited playbooks",
      "Role-based branching",
      "Smart nudges",
      "Audit history",
      "Priority support",
    ],
    span: "md:scale-[1.04]",
    featured: true,
  },
  {
    name: "Scale",
    monthly: 49,
    yearly: 39,
    blurb: "For whole departments.",
    features: ["Everything in Team", "SSO & SCIM", "Custom SLAs", "Dedicated CSM"],
    span: "",
    featured: false,
  },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="step-tag text-[color:var(--color-amber)]">
            // pick a tile, ship today
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            Simple, modular pricing
          </h2>

          <div className="mt-6 inline-flex items-center gap-1 rounded-2xl border border-[var(--color-line)] bg-white p-1 shadow-[var(--bento-shadow)]">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={cn(
                "cursor-pointer rounded-xl px-4 py-1.5 text-[13px] font-semibold transition-all",
                !yearly
                  ? "bg-[color:var(--color-primary)] text-white"
                  : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={cn(
                "flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-1.5 text-[13px] font-semibold transition-all",
                yearly
                  ? "bg-[color:var(--color-primary)] text-white"
                  : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
              )}
            >
              Yearly
              <span
                className={cn(
                  "step-tag rounded-md px-1.5 py-0.5",
                  yearly ? "bg-white/20 text-white" : "bg-[var(--color-accent-soft)] text-[color:var(--color-accent)]"
                )}
              >
                -20%
              </span>
            </button>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-[var(--bento-gap)] md:grid-cols-3">
          {PLANS.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly
            return (
              <Reveal
                key={p.name}
                delay={i * 0.08}
                className={cn(
                  "bento bento-hover flex flex-col p-7",
                  p.span,
                  p.featured &&
                    "border-[color:var(--color-primary)]/30 shadow-[var(--bento-shadow-lg)]"
                )}
              >
                {p.featured && (
                  <span className="absolute right-5 top-5 step-tag rounded-full bg-[color:var(--color-primary)] px-2.5 py-1 text-white">
                    most loved
                  </span>
                )}
                <h3 className="text-[15px] font-bold text-[var(--color-ink)]">{p.name}</h3>
                <p className="mt-1 text-[12.5px] text-[var(--color-ink-soft)]">{p.blurb}</p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="text-4xl font-extrabold tracking-tight text-[var(--color-ink)]">
                    ${price}
                  </span>
                  <span className="mb-1.5 text-[12px] text-[var(--color-ink-soft)]">
                    {price === 0 ? "forever" : "/ user / mo"}
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-[13px] text-[var(--color-ink)]">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[var(--color-accent-soft)]">
                        <Check className="size-3 text-[color:var(--color-accent)]" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#cta"
                  className={cn(
                    "mt-7 inline-flex cursor-pointer items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5",
                    p.featured
                      ? "bg-[color:var(--color-primary)] text-white shadow-[0_10px_30px_-10px_rgba(79,70,229,0.8)] hover:bg-[#443dd4]"
                      : "border border-[var(--color-line)] bg-white text-[var(--color-ink)] shadow-[var(--bento-shadow)]"
                  )}
                >
                  {price === 0 ? "Start free" : "Choose " + p.name}
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

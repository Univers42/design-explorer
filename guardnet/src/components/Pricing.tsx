import { useState } from "react"
import { Check } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"

type Cycle = "monthly" | "yearly"

const TIERS = [
  {
    name: "team",
    blurb: "For small teams that refuse to leak.",
    monthly: 19,
    yearly: 15,
    unit: "/user / mo",
    cta: "start today",
    highlighted: false,
    features: [
      "Up to 25 users",
      "End-to-end vaulting",
      "Private mesh transport",
      "Hardware passkeys",
      "7-day audit log",
    ],
  },
  {
    name: "business",
    blurb: "Zero-knowledge controls for the whole org.",
    monthly: 49,
    yearly: 39,
    unit: "/user / mo",
    cta: "start today",
    highlighted: true,
    features: [
      "Unlimited users",
      "Everything in Team",
      "Customer-managed keys",
      "Live threat telemetry",
      "1-year immutable audit log",
      "SSO / SCIM",
    ],
  },
  {
    name: "enterprise",
    blurb: "Sovereign deployment, your terms.",
    monthly: null,
    yearly: null,
    unit: "",
    cta: "contact sales",
    highlighted: false,
    features: [
      "Everything in Business",
      "Single-tenant / on-prem",
      "FedRAMP-ready controls",
      "Dedicated security engineer",
      "99.99% uptime SLA",
    ],
  },
]

export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>("yearly")

  return (
    <section id="pricing" className="scroll-mt-24 px-5 py-24 sm:px-6 md:px-10">
      <FadeUp className="mx-auto max-w-3xl text-center">
        <span className="text-xs tracking-[0.25em] text-white/50 uppercase">
          pricing
        </span>
        <h2 className="hero-title font-display mt-4 text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl">
          priced per seat, not per breach.
        </h2>

        <div className="mt-8 inline-flex items-center rounded-full border border-white/10 bg-card p-1">
          {(["monthly", "yearly"] as Cycle[]).map((c) => (
            <button
              key={c}
              onClick={() => setCycle(c)}
              aria-pressed={cycle === c}
              className={cn(
                "cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none",
                cycle === c ? "bg-white text-black" : "text-white/60 hover:text-white"
              )}
            >
              {c}
              {c === "yearly" ? (
                <span className="ml-2 text-xs text-signal">save 20%</span>
              ) : null}
            </button>
          ))}
        </div>
      </FadeUp>

      <div className="mx-auto mt-12 grid max-w-6xl gap-4 lg:grid-cols-3">
        {TIERS.map((t, i) => (
          <FadeUp key={t.name} delay={i * 0.07}>
            <div
              className={cn(
                "relative flex h-full flex-col rounded-3xl border p-8 transition-colors",
                t.highlighted
                  ? "border-signal/40 bg-gradient-to-b from-signal/[0.08] to-card"
                  : "border-white/10 bg-card hover:border-white/25"
              )}
            >
              {t.highlighted ? (
                <span className="absolute -top-3 left-8 rounded-full bg-signal px-3 py-1 text-xs font-medium text-black">
                  most chosen
                </span>
              ) : null}

              <h3 className="font-display text-2xl font-medium text-white">
                {t.name}
              </h3>
              <p className="mt-2 text-sm font-light text-white/60">{t.blurb}</p>

              <div className="mt-6 flex items-end gap-1">
                {t.monthly === null ? (
                  <span className="font-display text-4xl font-medium tracking-tight">
                    custom
                  </span>
                ) : (
                  <>
                    <span className="font-display text-5xl font-medium tracking-tight">
                      ${cycle === "monthly" ? t.monthly : t.yearly}
                    </span>
                    <span className="mb-2 text-sm text-white/50">{t.unit}</span>
                  </>
                )}
              </div>

              <a
                href={t.cta === "contact sales" ? "#contact" : "#contact"}
                className={cn(
                  "mt-6 cursor-pointer rounded-full px-6 py-3 text-center text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none",
                  t.highlighted
                    ? "bg-white text-black hover:bg-neutral-200"
                    : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                )}
              >
                {t.cta}
              </a>

              <ul className="mt-8 grid gap-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white/10 text-signal">
                      <Check className="size-3.5" />
                    </span>
                    <span className="text-sm font-light text-white/75">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

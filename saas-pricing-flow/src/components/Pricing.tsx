import { useRef, useState } from "react"
import { motion, useInView } from "motion/react"
import { cn } from "@/lib/utils"
import { plans, type Plan } from "@/data"
import { Check, Shield } from "./Icons"

function priceLabel(p: Plan, yearly: boolean) {
  const v = yearly ? p.priceYearly : p.priceMonthly
  if (v === "Free") return { big: "Free", sub: "forever" }
  if (v === "Custom") return { big: "Custom", sub: "tailored quote" }
  return { big: `$${v}`, sub: yearly ? "/ seat · billed yearly" : "/ seat · monthly" }
}

export function Pricing() {
  const [yearly, setYearly] = useState(true)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="pricing" className="auth-bg scroll-mt-24 py-24">
      <div ref={ref} className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-4">Transparent pricing</span>
          <h2 className="text-[clamp(2.1rem,4.4vw,3.2rem)] font-600">
            Plans that scale with your trust
          </h2>
          <p className="mt-4 text-[1.08rem] leading-relaxed text-[var(--color-muted)]">
            No hidden fees, no surprise overages. Every paid plan includes the
            same security baseline and our 30-day money-back guarantee.
          </p>
        </div>

        {/* Billing toggle */}
        <div className="mt-9 flex items-center justify-center">
          <div
            role="group"
            aria-label="Billing period"
            className="inline-flex items-center rounded-full border border-[var(--color-line)] bg-white p-1 shadow-[var(--shadow-1)]"
          >
            {(["Monthly", "Yearly"] as const).map((label) => {
              const active = (label === "Yearly") === yearly
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setYearly(label === "Yearly")}
                  className={cn(
                    "relative rounded-full px-5 py-2 font-[var(--font-sans)] text-[0.88rem] font-600 transition-colors",
                    active
                      ? "bg-[var(--color-navy)] text-white shadow-[var(--shadow-1)]"
                      : "text-[var(--color-muted)] hover:text-[var(--color-navy)]"
                  )}
                >
                  {label}
                  {label === "Yearly" && (
                    <span
                      className={cn(
                        "ml-2 rounded-full px-2 py-0.5 text-[0.66rem] font-700",
                        active
                          ? "bg-[var(--color-gold-bright)] text-[var(--color-navy)]"
                          : "bg-[var(--color-verify-bg)] text-[var(--color-verify)]"
                      )}
                    >
                      Save 20%
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {plans.map((p, i) => {
            const { big, sub } = priceLabel(p, yearly)
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 22 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className={cn(
                  "price-card flex flex-col p-7 pt-9",
                  p.featured && "price-card--pro lg:-mt-4 lg:mb-[-1rem]"
                )}
              >
                {p.badge && (
                  <span className="absolute right-6 top-6 rounded-full bg-[var(--color-brand)] px-3 py-1 font-[var(--font-sans)] text-[0.68rem] font-700 uppercase tracking-[0.08em] text-white shadow-[var(--shadow-1)]">
                    {p.badge}
                  </span>
                )}

                <h3 className="font-[var(--font-display)] text-[1.6rem] font-600 text-[var(--color-navy)]">
                  {p.name}
                </h3>
                <p className="mt-2 min-h-[3em] text-[0.95rem] leading-relaxed text-[var(--color-muted)]">
                  {p.blurb}
                </p>

                <div className="mt-5 flex items-end gap-2">
                  <span className="font-[var(--font-display)] text-[3rem] font-700 leading-none text-[var(--color-navy)]">
                    {big}
                  </span>
                  <span className="pb-1.5 font-[var(--font-sans)] text-[0.85rem] text-[var(--color-muted)]">
                    {sub}
                  </span>
                </div>

                <a
                  href="#contact"
                  className={cn(
                    "mt-6 w-full",
                    p.featured ? "btn-primary" : "btn-ghost"
                  )}
                >
                  {p.cta}
                </a>

                <div className="my-6 auth-rule" />

                <ul className="flex flex-1 flex-col gap-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[0.93rem] text-[var(--color-navy-700)]">
                      <span className="check-chip">
                        <Check width={13} height={13} />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-9 flex items-center justify-center gap-2.5 text-[0.92rem] text-[var(--color-muted)]">
          <Shield width={18} height={18} className="text-[var(--color-verify)]" />
          All prices in USD. Cancel anytime. 30-day money-back guarantee on paid plans.
        </div>
      </div>
    </section>
  )
}

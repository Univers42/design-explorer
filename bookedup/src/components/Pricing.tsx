import { useState } from "react"
import { motion } from "motion/react"
import { Check } from "lucide-react"
import { DeepShadowButton, SoftAccentButton } from "@/components/SoftPrimitives"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "Solo",
    monthly: 0,
    yearly: 0,
    tagline: "For getting your first bookings in.",
    features: [
      "1 booking page",
      "Calendar sync",
      "Email reminders",
      "Up to 50 bookings / mo",
    ],
    featured: false,
  },
  {
    name: "Pro",
    monthly: 24,
    yearly: 19,
    tagline: "For growing client-first businesses.",
    features: [
      "Unlimited booking pages",
      "SMS + email reminders",
      "Take deposits & payments",
      "Lead funnels & routing",
      "Custom branding",
    ],
    featured: true,
  },
  {
    name: "Team",
    monthly: 59,
    yearly: 49,
    tagline: "For teams booking together.",
    features: [
      "Everything in Pro",
      "Round-robin scheduling",
      "Shared team calendars",
      "Roles & permissions",
      "Priority support",
    ],
    featured: false,
  },
]

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="scroll-mt-24 px-4 py-20">
      <div className="mx-auto max-w-[1180px]">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D6452C]">
            Simple, soft pricing
          </span>
          <h2 className="mt-3 text-balance text-4xl font-extrabold tracking-[-0.02em] text-[#202020] sm:text-5xl">
            Pick a plan, fill your calendar
          </h2>

          <div className="mt-8 inline-flex items-center gap-3">
            <span
              className={cn(
                "text-sm font-semibold transition-colors",
                !yearly ? "text-[#202020]" : "text-[#8b94a3]",
              )}
            >
              Monthly
            </span>
            <button
              role="switch"
              aria-checked={yearly}
              aria-label="Toggle yearly billing"
              onClick={() => setYearly((v) => !v)}
              className="soft-pressed relative flex h-8 w-14 cursor-pointer items-center rounded-full px-1"
            >
              <motion.span
                layout
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
                className={cn(
                  "h-6 w-6 rounded-full",
                  yearly ? "accent-raised ml-auto" : "soft-raised-sm",
                )}
              />
            </button>
            <span
              className={cn(
                "text-sm font-semibold transition-colors",
                yearly ? "text-[#202020]" : "text-[#8b94a3]",
              )}
            >
              Yearly
              <span className="ml-1.5 rounded-full bg-[#2FAE6B]/15 px-2 py-0.5 text-[11px] font-bold text-[#1f8f54]">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
          {PLANS.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly
            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className={cn(
                  "relative flex flex-col rounded-[24px] p-8",
                  p.featured ? "soft-float ring-2 ring-[#F25C40]/25" : "soft-raised",
                )}
              >
                {p.featured && (
                  <span className="accent-raised absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-bold tracking-tight text-[#202020]">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm text-[#8b94a3]">{p.tagline}</p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="text-5xl font-black tracking-tight text-[#202020]">
                    ${price}
                  </span>
                  <span className="mb-1.5 text-sm font-medium text-[#8b94a3]">
                    /mo
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2FAE6B]/15 text-[#1f8f54]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="text-[#5b6473]">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  {p.featured ? (
                    <SoftAccentButton
                      onClick={() =>
                        document
                          .querySelector("#start")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                      className="w-full"
                    >
                      Start free trial
                    </SoftAccentButton>
                  ) : (
                    <DeepShadowButton
                      onClick={() =>
                        document
                          .querySelector("#start")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                      className="w-full"
                    >
                      Get started
                    </DeepShadowButton>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

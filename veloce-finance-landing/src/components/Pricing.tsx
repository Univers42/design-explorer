import { useState } from "react"
import { motion } from "motion/react"
import { Check } from "lucide-react"
import { Reveal } from "./Reveal"
import { TactileButton } from "./TactileButton"

const PLANS = [
  {
    name: "Spark",
    monthly: 0,
    yearly: 0,
    tag: "Personal",
    features: ["Instant sends", "2 currencies", "Basic insights", "Email support"],
    highlight: false,
  },
  {
    name: "Velocity",
    monthly: 12,
    yearly: 9,
    tag: "Most popular",
    features: [
      "Everything in Spark",
      "150+ currencies",
      "Round-up savings",
      "Haptic confirmations",
      "Priority support",
    ],
    highlight: true,
  },
  {
    name: "Fleet",
    monthly: 29,
    yearly: 24,
    tag: "Teams",
    features: [
      "Everything in Velocity",
      "Multi-user controls",
      "Approval flows",
      "API + webhooks",
    ],
    highlight: false,
  },
]

export function Pricing({ onCta }: { onCta: () => void }) {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="bg-[#f4f6fb] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="text-center font-manrope text-3xl font-semibold tracking-[-0.02em] text-[#00041f] md:text-5xl">
            Pricing that <span className="brand-grad">moves with you.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-8 flex items-center justify-center gap-3">
            <span
              className={`font-inter text-sm transition-colors ${!yearly ? "text-[#00041f] font-semibold" : "text-[#6b6f7d]"}`}
            >
              Monthly
            </span>
            <button
              role="switch"
              aria-checked={yearly}
              aria-label="Toggle yearly billing"
              onClick={() => setYearly((v) => !v)}
              className="tactile relative h-8 w-14 rounded-full transition-colors duration-150"
              style={{ background: yearly ? "#5c3779" : "rgba(0,4,31,0.2)" }}
            >
              <span
                className="knob absolute top-1 h-6 w-6 rounded-full bg-white shadow"
                style={{ transform: yearly ? "translateX(26px)" : "translateX(4px)" }}
              />
            </button>
            <span
              className={`font-inter text-sm transition-colors ${yearly ? "text-[#00041f] font-semibold" : "text-[#6b6f7d]"}`}
            >
              Yearly
            </span>
            <span className="rounded-full bg-[#22c55e]/15 px-2.5 py-1 font-inter text-xs font-semibold text-[#16a34a]">
              Save 25%
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly
            return (
              <Reveal key={p.name} delay={0.06 * i}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 380, damping: 22 }}
                  className={`relative h-full rounded-3xl border p-8 ${
                    p.highlight
                      ? "border-transparent bg-[#00041f] text-white shadow-[0_30px_70px_-30px_rgba(69,75,187,0.7)]"
                      : "border-[rgba(0,4,31,0.08)] bg-white"
                  }`}
                >
                  {p.highlight && (
                    <span className="brand-grad-bg absolute -top-3 left-8 rounded-full px-3 py-1 font-inter text-xs font-semibold text-white">
                      {p.tag}
                    </span>
                  )}
                  {!p.highlight && (
                    <span className="font-inter text-xs font-semibold tracking-wide text-[#6b6f7d] uppercase">
                      {p.tag}
                    </span>
                  )}
                  <h3
                    className={`mt-2 font-manrope text-2xl font-bold ${p.highlight ? "text-white" : "text-[#00041f]"}`}
                  >
                    {p.name}
                  </h3>
                  <div className="mt-4 flex items-end gap-1">
                    <motion.span
                      key={price}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18 }}
                      className={`font-manrope text-5xl font-bold ${p.highlight ? "text-white" : "text-[#00041f]"}`}
                    >
                      ${price}
                    </motion.span>
                    <span
                      className={`mb-2 font-inter text-sm ${p.highlight ? "text-white/60" : "text-[#6b6f7d]"}`}
                    >
                      /mo
                    </span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <Check
                          className={`h-4 w-4 shrink-0 ${p.highlight ? "text-[#22c55e]" : "text-[#5c3779]"}`}
                        />
                        <span
                          className={`font-inter text-[15px] ${p.highlight ? "text-white/80" : "text-[#49484f]"}`}
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <TactileButton
                      onClick={onCta}
                      variant={p.highlight ? "solid" : "outline"}
                      className={`w-full ${p.highlight ? "bg-white !text-[#00041f]" : ""}`}
                    >
                      {price === 0 ? "Start free" : "Choose " + p.name}
                    </TactileButton>
                  </div>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

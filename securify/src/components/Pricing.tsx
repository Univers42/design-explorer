import { useState } from "react"
import { motion } from "motion/react"
import { Check } from "lucide-react"
import { Reveal } from "./Reveal"

const plans = [
  {
    name: "starter",
    monthly: 0,
    yearly: 0,
    tag: "for solo builders",
    features: [
      "1 workspace",
      "end-to-end encryption",
      "basic audit log",
      "community support",
    ],
    featured: false,
  },
  {
    name: "team",
    monthly: 39,
    yearly: 31,
    tag: "for growing startups",
    features: [
      "unlimited workspaces",
      "zero-trust access + sso",
      "live threat detection",
      "compliance autopilot",
      "priority support",
    ],
    featured: true,
  },
  {
    name: "enterprise",
    monthly: 99,
    yearly: 82,
    tag: "for scale & regulators",
    features: [
      "everything in team",
      "dedicated key vault",
      "custom data residency",
      "24/7 incident response",
      "named security engineer",
    ],
    featured: false,
  },
]

const spring = { type: "spring" as const, stiffness: 260, damping: 18 }

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="relative px-5 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 text-center">
          <span className="jelly inline-block rounded-full px-4 py-1.5 text-xs text-white/70">
            pricing
          </span>
          <h2 className="hero-title mx-auto mt-5 max-w-xl text-4xl font-medium text-white md:text-6xl">
            pay for protection, not friction
          </h2>

          {/* squishy billing toggle */}
          <div className="jelly mx-auto mt-8 inline-flex items-center gap-1 rounded-full p-1.5">
            {(["monthly", "yearly"] as const).map((mode) => {
              const active = (mode === "yearly") === yearly
              return (
                <motion.button
                  key={mode}
                  whileTap={{ scale: 0.9 }}
                  transition={spring}
                  onClick={() => setYearly(mode === "yearly")}
                  className={`tactile squish relative rounded-full px-5 py-2 text-sm transition-colors ${
                    active ? "text-black" : "text-white/70 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="billing-pill"
                      transition={spring}
                      className="chrome gloss absolute inset-0 -z-10 rounded-full"
                    />
                  )}
                  {mode}
                  {mode === "yearly" && (
                    <span className="ml-1 text-xs opacity-70">-20%</span>
                  )}
                </motion.button>
              )
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly
            return (
              <Reveal key={p.name} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={spring}
                  className={`tactile relative flex h-full flex-col rounded-[2rem] p-8 ${
                    p.featured
                      ? "chrome gloss text-black"
                      : "clay clay-press text-white"
                  }`}
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#0a0a0a] px-4 py-1 text-xs font-medium text-white">
                      most squished
                    </span>
                  )}
                  <div
                    className={`text-sm ${
                      p.featured ? "text-black/60" : "text-white/60"
                    }`}
                  >
                    {p.tag}
                  </div>
                  <h3 className="mt-1 text-2xl font-medium">{p.name}</h3>
                  <div className="mt-5 flex items-end gap-1">
                    <span className="hero-title text-5xl font-medium">
                      ${price}
                    </span>
                    <span
                      className={`mb-1 text-sm ${
                        p.featured ? "text-black/60" : "text-white/60"
                      }`}
                    >
                      /mo
                    </span>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            p.featured ? "text-black" : "text-[#8ef0c8]"
                          }`}
                        />
                        <span
                          className={
                            p.featured ? "text-black/80" : "text-white/70"
                          }
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileTap={{ scale: 0.93 }}
                    transition={spring}
                    onClick={go}
                    className={`tactile squish mt-8 rounded-full px-6 py-3 text-sm font-medium ${
                      p.featured
                        ? "bg-[#0a0a0a] text-white hover:bg-[#1a1a1a]"
                        : "chrome gloss text-black"
                    }`}
                  >
                    {p.monthly === 0 ? "start free" : "choose " + p.name}
                  </motion.button>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

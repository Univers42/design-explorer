import { useState } from "react"
import { Check } from "lucide-react"
import { motion } from "motion/react"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "Starter",
    monthly: 0,
    yearly: 0,
    tagline: "For a single thriving idea.",
    features: ["1 motion board", "Up to 3 members", "Core transitions", "Community support"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Team",
    monthly: 14,
    yearly: 11,
    tagline: "For teams in constant motion.",
    features: [
      "Unlimited boards",
      "Living timelines",
      "Team Pulse dashboards",
      "Priority support",
      "Reduced-motion controls",
    ],
    cta: "Start today",
    featured: true,
  },
  {
    name: "Scale",
    monthly: 29,
    yearly: 24,
    tagline: "For orgs moving as one.",
    features: ["SSO & SCIM", "Advanced roles", "Audit log", "Dedicated success", "99.99% uptime"],
    cta: "Talk to us",
    featured: false,
  },
]

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="billing" className="relative bg-[#080c16] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-accent/80">Billing</span>
          <h2 className="mt-4 text-3xl font-light tracking-tight text-white sm:text-4xl md:text-5xl">
            Pricing that <span className="text-motion-gradient">keeps pace</span>
          </h2>

          {/* Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={cn(
                "relative cursor-pointer rounded-full px-4 py-1.5 text-sm transition-colors",
                !yearly ? "text-white" : "text-white/50"
              )}
            >
              {!yearly && (
                <motion.span layoutId="bill-pill" className="absolute inset-0 -z-10 rounded-full bg-white/15" />
              )}
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={cn(
                "relative cursor-pointer rounded-full px-4 py-1.5 text-sm transition-colors",
                yearly ? "text-white" : "text-white/50"
              )}
            >
              {yearly && (
                <motion.span layoutId="bill-pill" className="absolute inset-0 -z-10 rounded-full bg-white/15" />
              )}
              Yearly
              <span className="ml-1.5 text-xs text-accent">-20%</span>
            </button>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 100} as="div">
              <div
                className={cn(
                  "glass-panel group relative h-full overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-2",
                  p.featured && "border-primary/40 pulse-glow"
                )}
              >
                {p.featured && (
                  <span className="absolute right-5 top-5 rounded-full bg-gradient-to-r from-primary to-accent px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white">
                    Most loved
                  </span>
                )}
                <h3 className="text-lg font-normal text-white">{p.name}</h3>
                <p className="mt-1 text-sm text-white/50">{p.tagline}</p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="text-4xl font-light text-white">
                    ${yearly ? p.yearly : p.monthly}
                  </span>
                  <span className="mb-1.5 text-sm text-white/45">/mo</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                      <Check size={15} className="shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#start"
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector("#start")?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className={cn(
                    "mt-8 inline-flex w-full cursor-pointer items-center justify-center rounded-xl px-5 py-3 text-sm transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    p.featured
                      ? "bg-gradient-to-r from-primary to-accent font-normal text-white"
                      : "border border-white/15 bg-white/5 font-light text-white/90 hover:bg-white/10"
                  )}
                >
                  {p.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

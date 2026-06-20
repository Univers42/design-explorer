import { motion } from "motion/react"
import { Check } from "lucide-react"
import { plans } from "@/data"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <FadeUp className="mx-auto mb-14 max-w-2xl text-center">
        <p className="mb-3 text-sm font-600 uppercase tracking-[0.2em] text-aurora-magenta-2">
          Pricing
        </p>
        <h2 className="text-3xl font-700 leading-tight sm:text-5xl">
          Pick your <span className="aurora-text">advantage</span>
        </h2>
        <p className="mt-4 text-fg-muted">
          Start free, upgrade when the edge pays for itself. No contracts, cancel anytime.
        </p>
      </FadeUp>

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative flex flex-col rounded-card p-7",
              plan.featured
                ? "aurora-ring aurora-glass scale-[1.02] shadow-[0_24px_70px_-24px_rgba(155,92,255,0.7)]"
                : "border border-white/10 bg-white/[0.02]"
            )}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full aurora-fill px-3 py-1 text-[11px] font-700 uppercase tracking-wide text-ink">
                Most popular
              </span>
            )}

            <h3 className="font-display text-lg font-600">{plan.name}</h3>
            <div className="mt-3 flex items-end gap-1">
              <span
                className={cn(
                  "font-display text-4xl font-700",
                  plan.featured ? "aurora-text" : "text-fg"
                )}
              >
                {plan.price}
              </span>
              <span className="mb-1 text-sm text-fg-dim-2">{plan.cadence}</span>
            </div>
            <p className="mt-3 text-sm text-fg-muted">{plan.blurb}</p>

            <ul className="mt-6 space-y-3">
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-fg-muted">
                  <Check className="mt-0.5 size-4 shrink-0 text-aurora-cyan" />
                  {feat}
                </li>
              ))}
            </ul>

            <a
              href="#cta"
              className={cn(
                "shimmer mt-7 cursor-pointer rounded-full px-5 py-3 text-center text-sm font-600 transition-transform hover:scale-[1.03]",
                plan.featured
                  ? "aurora-fill text-ink shadow-[0_10px_36px_-10px_rgba(79,123,255,0.9)]"
                  : "aurora-ring bg-white/5 text-fg hover:bg-white/10"
              )}
            >
              {plan.cta}
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

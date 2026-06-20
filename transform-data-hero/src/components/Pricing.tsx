import { motion } from "motion/react"
import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { Button } from "@/components/ui/button"
import { SectionHead } from "./SectionHead"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="snap-block relative scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          kicker="Pricing"
          kickerColor="var(--color-neon)"
          title="Pick your block"
          sub="Start free. Scale when your questions do. No hidden seats, no data-team gatekeeping."
        />

        <div className="grid items-start gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={cn(
                "block-card relative flex flex-col p-7",
                plan.featured && "lg:-translate-y-3 lg:shadow-[14px_14px_0_0_var(--color-ink)]"
              )}
            >
              {plan.badge && (
                <span className="font-display absolute -top-4 left-1/2 -translate-x-1/2 rounded-full border-[3px] border-ink bg-[var(--color-sun)] px-4 py-1 text-xs font-bold uppercase tracking-wide text-ink shadow-[3px_3px_0_0_var(--color-ink)]">
                  {plan.badge}
                </span>
              )}

              <span
                className="font-display mb-4 inline-block w-fit rounded-lg border-[3px] border-ink px-3 py-1 text-sm font-bold uppercase tracking-wide"
                style={{ background: plan.bg, color: plan.fg }}
              >
                {plan.name}
              </span>

              <div className="flex items-end gap-1">
                <span className="font-display text-5xl font-bold tracking-tighter">{plan.price}</span>
                {plan.cadence && <span className="mb-1.5 text-sm font-medium text-ink/60">{plan.cadence}</span>}
              </div>
              <p className="mt-3 text-base font-medium text-ink/70">{plan.blurb}</p>

              <ul className="my-6 flex flex-col gap-3">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-3 text-base font-medium">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 border-ink bg-[var(--color-neon)]">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.variant}
                className="mt-auto w-full"
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

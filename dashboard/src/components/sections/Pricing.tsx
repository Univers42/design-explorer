import { Check, Star } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { pricing } from "@/data"
import { cn } from "@/lib/utils"

export default function Pricing() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="snap-start scroll-mt-24 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 text-center">
          <span className="label text-sm text-purple">No contracts</span>
          <h2 className="display mx-auto mt-2 max-w-3xl text-[clamp(2rem,5vw,3.5rem)] uppercase">
            Pick your block
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg font-medium text-ink/70">
            Every plan ships the full vibrant dashboard. Scale rooms and
            attendees as your event grows.
          </p>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-3">
          {pricing.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className={cn(
                "block block-hover relative bg-paper p-7",
                plan.popular && "block-lg lg:-translate-y-3"
              )}
            >
              {plan.popular && (
                <span className="label absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border-[3px] border-ink bg-pink px-4 py-1.5 text-xs text-white">
                  <Star className="size-3.5" strokeWidth={3} fill="currentColor" />
                  Most popular
                </span>
              )}

              {/* color header block */}
              <div
                className={cn(
                  "block block-sm flex items-baseline justify-between p-5",
                  plan.color,
                  plan.text
                )}
              >
                <div>
                  <div className="font-display text-2xl font-bold uppercase tracking-tight">
                    {plan.name}
                  </div>
                  <div className="mt-1 text-xs font-bold uppercase tracking-wide opacity-80">
                    {plan.cadence}
                  </div>
                </div>
                <div className="font-display text-4xl font-bold tracking-tight">
                  {plan.price}
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md border-2 border-ink bg-neon">
                      <Check className="size-4 text-ink" strokeWidth={3.5} />
                    </span>
                    <span className="text-sm font-medium">{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "pink" : "outline"}
                className="mt-7 w-full"
                onClick={() => go("#contact")}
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

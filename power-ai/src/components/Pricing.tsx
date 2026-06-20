import { motion } from "motion/react"
import { Check, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PRICING } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing({ onCta }: { onCta: () => void }) {
  return (
    <section id="pricing" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Simple pricing
        </span>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Start free. Upgrade when it pays for itself.
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Most teams see ROI in week one. Cancel in one click, anytime.
        </p>
      </div>

      <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
        {PRICING.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className={cn(
              "relative flex flex-col rounded-3xl border p-7",
              p.highlight
                ? "border-accent/50 bg-card shadow-[0_24px_70px_-30px_var(--accent)] lg:-mt-4 lg:mb-4"
                : "border-border bg-card trust-shadow"
            )}
          >
            {p.highlight && (
              <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent-foreground shadow-lg">
                <Star className="size-3.5 fill-current" />
                Most popular
              </span>
            )}
            <h3 className="text-lg font-bold tracking-tight">{p.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
            <div className="mt-5 flex items-end gap-1.5">
              <span className="text-4xl font-extrabold tracking-tight">{p.price}</span>
              <span className="pb-1 text-sm text-muted-foreground">{p.cadence}</span>
            </div>
            <ul className="mt-6 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-success"
                    strokeWidth={3}
                  />
                  <span className="text-foreground/90">{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-7">
              <Button
                variant={p.highlight ? "cta" : "outline"}
                size="lg"
                className={cn("w-full", p.highlight && "cta-glow")}
                onClick={onCta}
              >
                {p.cta}
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

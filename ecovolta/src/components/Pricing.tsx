import { motion } from "motion/react"
import { Check } from "lucide-react"
import { plans } from "@/data"
import { SectionHeading } from "@/components/SectionHeading"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="relative bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow="Packages"
          title="A plan that pays from sunlight"
          intro="Right-sized systems for homes, businesses and whole estates — most funded straight from the savings they create."
        />

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "relative flex flex-col rounded-xl border p-8 shadow-soft",
                p.featured
                  ? "border-olive bg-olive text-primary-foreground shadow-leaf lg:-translate-y-3"
                  : "border-border bg-card"
              )}
            >
              {p.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-bark shadow-soft">
                  Most chosen
                </span>
              )}
              <h3
                className={cn(
                  "font-serif text-2xl font-medium",
                  p.featured ? "text-cream" : "text-bark"
                )}
              >
                {p.name}
              </h3>
              <p
                className={cn(
                  "mt-2 text-sm",
                  p.featured ? "text-cream/85" : "text-muted-foreground"
                )}
              >
                {p.blurb}
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span
                  className={cn(
                    "font-serif text-4xl font-normal",
                    p.featured ? "text-gold" : "text-terracotta"
                  )}
                >
                  {p.price}
                </span>
                <span
                  className={cn(
                    "text-sm",
                    p.featured ? "text-cream/75" : "text-muted-foreground"
                  )}
                >
                  {p.cadence}
                </span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        p.featured ? "text-gold" : "text-olive"
                      )}
                    />
                    <span
                      className={p.featured ? "text-cream/90" : "text-foreground"}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={cn(
                  "mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5 cursor-pointer",
                  p.featured
                    ? "bg-cream text-moss"
                    : "bg-bark text-cream"
                )}
              >
                {p.price === "Custom" ? "Request a quote" : "Choose " + p.name}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

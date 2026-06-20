import { motion } from "motion/react"
import { Check } from "lucide-react"
import { PRICING } from "@/data"
import { SplitReveal } from "./Kinetic"
import { cn } from "@/lib/utils"

export function Pricing() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-overlay opacity-20" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-14 text-center">
          <p className="mb-4 font-mono text-xs tracking-[0.3em] text-cyan uppercase">
            // Pricing
          </p>
          <h2 className="font-display text-[clamp(2rem,6vw,4.5rem)] leading-[0.95] font-bold tracking-tight uppercase">
            <SplitReveal as="span" by="word" text="Pick your tempo" stagger={0.08} />
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PRICING.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className={cn(
                "relative flex flex-col rounded-2xl border p-8 transition-all",
                p.featured
                  ? "border-cyan/50 bg-card glow-cyan"
                  : "border-white/10 bg-card hover:border-white/20"
              )}
            >
              {p.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-cyan px-3 py-1 font-mono text-[10px] font-bold tracking-widest text-primary-foreground uppercase">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-lg font-bold tracking-tight uppercase">
                {p.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {p.blurb}
              </p>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-5xl font-bold tracking-tight text-foreground">
                  ${p.price}
                </span>
                <span className="mb-1.5 font-mono text-sm text-muted-foreground">
                  {p.period}
                </span>
              </div>
              <ul className="mt-7 flex flex-1 flex-col gap-3">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 font-mono text-sm text-muted-foreground"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-cyan" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className={cn(
                  "mt-8 cursor-pointer rounded-full px-6 py-3 font-mono text-xs font-bold tracking-wide uppercase transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  p.featured
                    ? "bg-cyan text-primary-foreground hover:shadow-[0_0_28px_-2px_rgba(0,229,255,0.7)]"
                    : "border border-white/15 text-foreground hover:border-cyan hover:text-cyan"
                )}
              >
                {p.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

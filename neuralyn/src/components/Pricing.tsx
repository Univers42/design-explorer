import { Check } from "lucide-react"
import { motion } from "motion/react"
import { FadeUp } from "./FadeUp"
import { pricing } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="relative mx-auto max-w-7xl px-5 py-24 md:px-10">
      <FadeUp className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-iridescent">
          Pricing
        </p>
        <h2 className="glow-text text-4xl font-medium tracking-[-1px] md:text-5xl">
          Plans that scale with your{" "}
          <span className="font-serif italic font-normal text-iridescent">
            curiosity.
          </span>
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Start free forever. Upgrade the moment your data gets interesting.
        </p>
      </FadeUp>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {pricing.map((p, i) => (
          <FadeUp key={p.name} delay={i * 0.08}>
            <div
              className={cn(
                "holo-ring relative flex h-full flex-col p-7",
                p.featured && "lg:-translate-y-3"
              )}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full btn-aurora px-3 py-1 text-xs font-semibold">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <div className="mt-3 flex items-end gap-1">
                <span
                  className={cn(
                    "text-4xl font-bold",
                    p.featured && "text-iridescent"
                  )}
                >
                  {p.price}
                </span>
                <span className="mb-1 text-sm text-muted-foreground">
                  {p.cadence}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{p.tagline}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full bg-aurora-violet/25">
                      <Check className="size-3 text-aurora-cyan" strokeWidth={3} />
                    </span>
                    <span className="text-fg/90">{f}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => go("#contact")}
                className={cn(
                  "mt-7 w-full cursor-pointer rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-cyan/70",
                  p.featured
                    ? "btn-aurora"
                    : "border border-border text-fg hover:bg-accent"
                )}
              >
                {p.cta}
              </motion.button>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

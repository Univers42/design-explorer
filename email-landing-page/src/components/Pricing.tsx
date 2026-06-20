import { motion } from "motion/react"
import { Check } from "lucide-react"
import { plans } from "@/data"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="relative px-4 py-24">
      {/* SVG noise watermark filter (per spec) */}
      <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-50" aria-hidden="true">
        <filter id="c3-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" stitchTiles="stitch" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.075" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="in" result="noise" />
          <feBlend in="SourceGraphic" in2="noise" mode="overlay" />
        </filter>
        <rect width="100%" height="100%" filter="url(#c3-noise)" fill="#0a0f1c" />
      </svg>

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-gilded text-sm font-bold uppercase tracking-[0.25em]">Pricing</span>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-silver-2 sm:text-5xl">
            Pick your <span className="text-chrome">depth</span>.
          </h2>
          <p className="mt-4 text-silver/65">Start free. Upgrade when your inbox earns it. Cancel any time.</p>
        </motion.div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className={cn(
                "relative flex flex-col rounded-[1.6rem] p-7",
                p.featured
                  ? "surface-metal shadow-float bezel-top scale-[1.02] border-gold/40 lg:-translate-y-3"
                  : "surface-glass shadow-extrude"
              )}
            >
              {p.featured && (
                <span className="bevel-gold shadow-gold absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#241a02]">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-lg font-bold text-silver-2">{p.name}</h3>
              <p className="mt-1 text-sm text-silver/55">{p.blurb}</p>
              <div className="mt-5 flex items-end gap-1.5">
                <span className={cn("font-display text-5xl font-extrabold", p.featured ? "text-gilded" : "text-chrome")}>
                  {p.price}
                </span>
                <span className="mb-2 text-sm text-silver/50">/ {p.cadence}</span>
              </div>
              <ul className="mt-6 flex flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-silver/80">
                    <span className={cn(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full shadow-press",
                      p.featured ? "bevel-gold text-[#241a02]" : "surface-metal text-emerald"
                    )}>
                      <Check className="size-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={p.featured ? "default" : "metal"}
                className="mt-7 w-full"
                onClick={() => document.querySelector("#cta")?.scrollIntoView({ behavior: "smooth" })}
              >
                {p.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

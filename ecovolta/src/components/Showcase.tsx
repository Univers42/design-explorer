import { motion } from "motion/react"
import { Sun, Leaf, ArrowUpRight } from "lucide-react"
import { HeroVideoBg } from "@/components/HeroVideoBg"

export function Showcase() {
  return (
    <section id="showcase" className="relative bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-8 lg:grid-cols-2">
        {/* Organic media frame reusing the same-origin hero footage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grain radius-organic relative aspect-square w-full overflow-hidden border border-border shadow-leaf"
        >
          <HeroVideoBg className="z-0" />
          <div
            aria-hidden
            className="absolute inset-0 z-[2] bg-gradient-to-t from-moss/60 via-transparent to-transparent"
          />
          <div className="absolute bottom-6 left-6 z-10 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-leaf bg-gold text-bark shadow-soft">
              <Sun className="h-5 w-5" />
            </span>
            <div>
              <p className="font-serif text-lg text-cream drop-shadow">
                Sunvalley Field
              </p>
              <p className="text-xs text-cream/80">Live, generating now</p>
            </div>
          </div>
        </motion.div>

        {/* Copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-foreground">
            <Leaf className="h-3.5 w-3.5" />
            Photovoltaic
          </span>
          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight text-bark tracking-tight-custom md:text-4xl lg:text-5xl">
            Panels that read the sun like the land does
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            Our arrays track the same light a meadow does — angled to your
            latitude, shaded by nothing, and tuned each season so the yield you
            saw on day one is the yield you see in year twenty.
          </p>

          <ul className="mt-7 space-y-4">
            {[
              "Site-modelled tilt and string design",
              "Micro-inverters for panel-level resilience",
              "Storage-first so the evening runs on daylight",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-olive text-primary-foreground">
                  <Leaf className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm text-foreground md:text-base">{t}</span>
              </li>
            ))}
          </ul>

          <a
            href="#pricing"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-accent-foreground shadow-soft transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            See packages
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

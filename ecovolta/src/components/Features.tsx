import { motion } from "motion/react"
import { features } from "@/data"
import { SectionHeading } from "@/components/SectionHeading"

export function Features() {
  return (
    <section id="features" className="relative bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow="What we build"
          title="Clean energy, distilled from the land"
          intro="Every system is surveyed by hand and shaped to its site — solar, storage, charging and wind, built and serviced by one crew."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: (i % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grain group relative overflow-hidden rounded-lg border border-border bg-card p-7 shadow-soft transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="relative z-[2] grid h-12 w-12 place-items-center rounded-leaf bg-secondary text-olive-deep transition-colors group-hover:bg-terracotta group-hover:text-accent-foreground">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="relative z-[2] mt-5 font-serif text-xl font-medium text-bark">
                  {f.title}
                </h3>
                <p className="relative z-[2] mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.body}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

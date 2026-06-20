import { motion } from "motion/react"
import { steps } from "@/data"
import { SectionHeading } from "@/components/SectionHeading"

export function HowItWorks() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-cream-deep py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          align="left"
          eyebrow="The process"
          title="From sun-path to switch-on"
          intro="Four unhurried steps — read the land, distil the design, build it well, and grow the yield for decades."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative rounded-petal border border-border bg-card p-7 shadow-soft"
            >
              <span className="font-serif text-5xl font-normal text-terracotta/80">
                {s.n}
              </span>
              <h3 className="mt-4 font-serif text-xl font-medium text-bark">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

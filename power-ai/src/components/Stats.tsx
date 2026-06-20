import { motion } from "motion/react"
import { STATS } from "@/data"

export function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border trust-shadow md:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.07 }}
            className="bg-card px-6 py-8 text-center"
          >
            <div className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
              {s.value}
            </div>
            <div className="mt-1.5 text-sm font-medium text-muted-foreground">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

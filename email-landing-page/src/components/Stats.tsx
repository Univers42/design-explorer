import { motion } from "motion/react"
import { stats } from "@/data"

export function Stats() {
  return (
    <section className="relative px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="surface-metal shadow-extrude grain bezel-top relative overflow-hidden rounded-[1.6rem] p-2">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.3rem] bg-silver/10 lg:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
                className="bg-[#070c16] px-6 py-8 text-center"
              >
                <div className="text-gilded font-display text-3xl font-extrabold sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-1.5 text-xs text-silver/55">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

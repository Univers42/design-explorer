import { motion } from "motion/react"
import { stats } from "@/data"

export function Stats() {
  return (
    <section id="stats" className="relative overflow-hidden bg-moss py-20 md:py-24">
      <div
        aria-hidden
        className="breathe absolute -right-24 -top-24 h-80 w-80 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(207,155,78,0.35) 0%, rgba(207,155,78,0) 70%)",
        }}
      />
      <div className="grain mx-auto max-w-7xl px-4 md:px-8">
        <div className="relative z-[2] mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-normal leading-tight text-cream md:text-4xl">
            Quietly powering a greener grid
          </h2>
          <p className="mt-3 text-sm text-cream/80 md:text-base">
            Numbers from real EcoVolta sites — measured, not estimated.
          </p>
        </div>

        <div className="relative z-[2] mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-leaf border border-cream/15 bg-cream/5 p-6 text-center backdrop-blur-sm"
            >
              <p className="font-serif text-4xl font-normal text-gold md:text-5xl">
                {s.value}
              </p>
              <p className="mt-2 text-sm text-cream/80">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

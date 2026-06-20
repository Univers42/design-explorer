import { motion, useReducedMotion } from "motion/react"
import { MODULES } from "@/data"

export function Modules() {
  const reduce = useReducedMotion()
  return (
    <section id="modules" className="relative px-4 sm:px-6 py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex clay rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-ink-soft">
            One soft surface, every workflow
          </span>
          <h2 className="mt-5 text-balance text-4xl sm:text-5xl font-black tracking-tight text-ink">
            Modules that <span className="text-jelly-deep">bend</span> to your team
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Eight HR workflows, all built from the same squishy material. Tap any tile —
            it presses, it bounces, it responds.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m, i) => (
            <motion.article
              key={m.title}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 140, damping: 16, delay: i * 0.05 }}
              whileHover={reduce ? undefined : { y: -6 }}
              className="clay group rounded-[2rem] p-7"
            >
              <motion.span
                whileHover={reduce ? undefined : { rotate: [-6, 6, -3, 0], scale: 1.08 }}
                transition={{ type: "spring", stiffness: 280, damping: 9 }}
                className="grid h-14 w-14 place-items-center rounded-2xl gloss relative"
                style={{
                  background: `radial-gradient(120% 90% at 30% 12%, rgba(255,255,255,.9), transparent 55%), ${m.tint}`,
                  boxShadow: `0 12px 22px -8px ${m.tint}`,
                }}
              >
                <m.icon className="h-6 w-6 text-ink" />
              </motion.span>
              <h3 className="mt-5 text-xl font-extrabold text-ink">{m.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{m.blurb}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

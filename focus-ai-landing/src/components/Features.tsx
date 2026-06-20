import { motion, useReducedMotion } from "motion/react"
import { Reveal } from "./Reveal"
import { FEATURES } from "@/data"

export function Features() {
  const reduce = useReducedMotion()
  return (
    <section id="capabilities" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan">
            Capabilities
          </span>
          <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">
            Six systems that move <span className="text-kinetic">with you</span>.
          </h2>
          <p className="mt-4 text-muted">
            Every capability is built around motion — sensing change, responding in
            under 40ms, and easing the next right action into view.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06} dir="up">
              <motion.article
                whileHover={reduce ? undefined : { y: -8 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="card-tilt group relative h-full overflow-hidden rounded-2xl glass p-6"
              >
                {/* moving accent glow */}
                <span
                  className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
                  style={{ background: f.accent }}
                />
                <span
                  className="relative grid size-12 place-items-center rounded-xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                  style={{ background: `color-mix(in srgb, ${f.accent} 18%, transparent)` }}
                >
                  <f.icon className="size-6" style={{ color: f.accent }} />
                </span>
                <h3 className="relative mt-5 text-xl font-bold">{f.title}</h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-muted">{f.body}</p>
                <span
                  className="absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full"
                  style={{ background: f.accent }}
                />
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

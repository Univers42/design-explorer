import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { STEPS } from "@/data"
import { SoftVideoCard } from "./SoftVideoCard"

export function Showcase() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="showcase" className="px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div
          className="soft-raised-lg overflow-hidden p-6 sm:p-10 lg:p-14"
          style={{ borderRadius: "2.25rem" }}
        >
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto w-full max-w-xs animate-float"
            >
              <SoftVideoCard />
            </motion.div>

            <div ref={ref}>
              <span className="soft-chip inline-flex px-4 py-2 text-sm font-semibold text-ink-soft">
                How it works
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Three soft moves, <span className="text-grad">one living world.</span>
              </h2>
              <p className="mt-4 text-lg text-ink-soft">
                Watch the same clip breathe inside a soft frame — that's the feel
                you ship in every scene.
              </p>

              <ol className="mt-9 space-y-4">
                {STEPS.map((s, i) => (
                  <motion.li
                    key={s.n}
                    initial={{ opacity: 0, x: 24 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-start gap-4 rounded-2xl soft-sunken p-4"
                  >
                    <span
                      className="grid size-11 shrink-0 place-items-center rounded-xl font-display text-sm font-extrabold text-white"
                      style={{
                        background: "linear-gradient(145deg,#5b7cfa,#3f5fe0)",
                        boxShadow:
                          "4px 4px 9px rgba(63,95,224,0.35), -3px -3px 8px rgba(255,255,255,0.85), inset 0 1px 0 rgba(255,255,255,0.45)",
                      }}
                    >
                      {s.n}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-ink">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-ink-soft">{s.body}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

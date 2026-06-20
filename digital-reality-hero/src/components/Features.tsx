import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { FEATURES } from "@/data"

export function Features() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="features" className="px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="soft-chip inline-flex px-4 py-2 text-sm font-semibold text-ink-soft">
            Why it feels different
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Soft on the surface.{" "}
            <span className="text-grad">Serious underneath.</span>
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Every block is extruded from a single calm surface — real depth,
            improved contrast, and motion that never shouts.
          </p>
        </div>

        <div ref={ref} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="group soft-raised p-7 transition-all duration-300 hover:-translate-y-1"
              style={{ borderRadius: "1.5rem" }}
            >
              <span
                className="grid size-14 place-items-center rounded-2xl text-white transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: `linear-gradient(145deg, ${f.tint}, ${f.tint}cc)`,
                  boxShadow: `5px 5px 12px ${f.tint}55, -4px -4px 10px rgba(255,255,255,0.9), inset 0 1px 0 rgba(255,255,255,0.5)`,
                }}
              >
                <f.icon className="size-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-extrabold text-ink">
                {f.title}
              </h3>
              <p className="mt-2.5 leading-relaxed text-ink-soft">{f.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

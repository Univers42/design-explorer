import { motion } from "motion/react"
import { SectionLabel } from "@/components/SectionLabel"
import { FEATURE_CARDS } from "@/data"

export function Cards() {
  return (
    <section id="cards" className="border-b-[4px] border-ink bg-paper py-20">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <SectionLabel chip="04 · Cards">cards</SectionLabel>
        <p className="mb-10 max-w-xl text-lg font-semibold text-muted-foreground">
          Feature tiles share one anatomy: a colored icon badge, a bold title, supporting
          copy, and a tilt that gives the grid its Memphis swagger.
        </p>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          {FEATURE_CARDS.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className={`m-card m-press bg-white p-7 ${c.rot}`}
            >
              <div
                className="mb-5 grid size-16 place-items-center border-[3px] border-ink text-3xl [box-shadow:4px_4px_0_0_var(--ink)]"
                style={{ background: c.color }}
                aria-hidden
              >
                {c.emoji}
              </div>
              <h3 className="text-2xl font-extrabold text-ink">{c.title}</h3>
              <p className="mt-2 text-base font-semibold leading-relaxed text-muted-foreground">
                {c.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

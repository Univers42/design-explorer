import { motion } from "motion/react"
import { FEATURES } from "@/data"

const reveal = {
  hidden: { opacity: 0, y: 14, clipPath: "inset(0 0 100% 0)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.01, delay: i * 0.06 }, // hard, step-like
  }),
}

export default function Method() {
  return (
    <section id="method" className="border-t-[1.5px] border-ink py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="label-mono">§ The Method</span>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            Six quiet features.
            <br />
            None of them buzz.
          </h2>
          <p className="mt-4 font-body text-lg text-pencil">
            Everything in Equilibrium is printed, not pushed. High contrast,
            matte, and reading-first — built to be closed as easily as it is
            opened.
          </p>
        </div>

        <div className="grid gap-px border-[1.5px] border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.article
              key={f.title}
              custom={i}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="group relative bg-paper p-7 transition-none hover:bg-paper-2"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center border-[1.5px] border-ink text-ink transition-none group-hover:bg-ink group-hover:text-paper">
                  <f.icon size={20} strokeWidth={1.75} />
                </span>
                <span className="font-mono text-sm text-faint">{f.no}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium text-ink">
                {f.title}
              </h3>
              <p className="mt-2 font-body leading-relaxed text-pencil">
                {f.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

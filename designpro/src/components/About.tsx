import { motion } from "motion/react"

const PILLARS = [
  {
    no: "01",
    title: "Read the brief",
    body: "Every cohort opens with a printed brief. We slow down, annotate by hand, and design from understanding — not from dribbble scroll.",
  },
  {
    no: "02",
    title: "Critique in ink",
    body: "Weekly studio crits with practising leads. Feedback is direct, written, and kept — a paper trail of how your thinking sharpened.",
  },
  {
    no: "03",
    title: "Ship the portfolio",
    body: "You leave with three case studies, a systems mindset, and the vocabulary to defend decisions in any product room on earth.",
  },
]

export default function About() {
  return (
    <section id="about" className="border-t border-ink bg-paper-2">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col gap-3 border-b border-ink pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="label">The Method</span>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-medium leading-tight sm:text-5xl">
              A studio that reads like a journal, not a feed.
            </h2>
          </div>
          <p className="max-w-sm font-body text-sm italic text-pencil">
            Distraction-free by design. Calm, high-contrast, made to be revisited.
          </p>
        </div>

        <div className="mt-10 grid gap-px bg-ink sm:grid-cols-3">
          {PILLARS.map((p, i) => (
            <motion.article
              key={p.no}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="refresh group bg-paper p-7 sm:p-8"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-sm tracking-widest pencil">{p.no}</span>
                <span className="halftone-fine h-8 w-8 opacity-40 group-hover:opacity-0" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-medium">{p.title}</h3>
              <p className="mt-3 font-body text-[0.95rem] leading-relaxed text-ink-2 group-hover:text-paper-2">
                {p.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

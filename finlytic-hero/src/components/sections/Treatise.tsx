import { motion } from "motion/react"

export function Treatise() {
  return (
    <section id="treatise" className="relative border-y border-[var(--border)] px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="overline">A Preface</p>
        <div className="brass-rule my-6 mx-auto w-full max-w-sm">
          <span className="font-label text-sm tracking-[0.4em]">§</span>
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading text-[clamp(2rem,5vw,3.4rem)] font-medium leading-[1.05] text-[var(--fg)]"
        >
          Labour is finite. <span className="brass-text italic">Scholarship</span> compounds.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="dropcap mx-auto mt-9 max-w-2xl text-left font-body text-xl leading-relaxed text-[var(--fg)]/90"
        >
          Finlytic was built on a quiet conviction: that the repetitive ought to be
          entrusted to a diligent hand, freeing the curious mind for the work only it
          can do. Our agent does not tire, does not lose the thread, and keeps a
          faithful record of every decision — the way a great library keeps its
          collection. You bring the judgement; it brings the discipline.
        </motion.p>
      </div>

      <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--border)] sm:grid-cols-4">
        {[
          { v: "MMXXVI", k: "Founded" },
          { v: "3,400+", k: "Houses served" },
          { v: "11M", k: "Tasks sealed" },
          { v: "99.4%", k: "Accuracy" },
        ].map((s) => (
          <div key={s.k} className="bg-[var(--bg-alt)] px-4 py-8 text-center">
            <p className="font-heading text-3xl text-[var(--accent-brass)]">{s.v}</p>
            <p className="mt-1 font-label text-[0.6rem] uppercase tracking-[0.2em] text-[var(--muted-fg)]">
              {s.k}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

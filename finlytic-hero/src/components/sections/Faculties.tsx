import { motion } from "motion/react"
import { faculties } from "@/data"

export function Faculties() {
  return (
    <section id="faculties" className="px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="overline">The Faculties</p>
          <h2 className="mt-4 font-heading text-[clamp(2rem,5vw,3.4rem)] font-medium leading-[1.05] text-[var(--fg)]">
            Six disciplines, <span className="brass-text italic">one tireless fellow</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-body text-lg text-[var(--muted-fg)]">
            Each faculty is a standing department of your operation, staffed by the
            same diligent agent and held to the same scholarly standard.
          </p>
        </header>

        <div className="brass-rule my-14 mx-auto w-full max-w-lg">
          <span className="font-label text-sm tracking-[0.4em]">✦</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {faculties.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="oak-card group relative rounded-sm p-7 transition-transform duration-500 hover:-translate-y-1"
              >
                <span className="absolute right-5 top-4 font-label text-3xl text-[var(--muted)] transition-colors duration-500 group-hover:text-[var(--accent-brass)]/40">
                  {f.numeral}
                </span>
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-sm border border-[var(--accent-brass)]/40 bg-[var(--muted)]/50 text-[var(--accent-brass)]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-heading text-2xl text-[var(--fg)]">{f.title}</h3>
                <p className="mt-3 font-body text-[1.02rem] leading-relaxed text-[var(--muted-fg)]">
                  {f.body}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

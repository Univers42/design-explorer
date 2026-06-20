import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { testaments } from "@/data"

export function Testaments() {
  const [idx, setIdx] = useState(0)
  const t = testaments[idx]
  const move = (d: number) =>
    setIdx((i) => (i + d + testaments.length) % testaments.length)

  return (
    <section
      id="testaments"
      className="relative overflow-hidden border-y border-[var(--border)] bg-[var(--bg-alt)] px-5 py-28 sm:px-8"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="overline">Testaments</p>
        <div className="brass-rule my-6 mx-auto w-full max-w-sm">
          <span className="font-label text-sm tracking-[0.4em]">❝</span>
        </div>

        <div className="relative min-h-[16rem]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={idx}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <Quote className="mx-auto mb-6 h-8 w-8 text-[var(--accent-brass)]/60" />
              <p className="font-heading text-[clamp(1.4rem,3.2vw,2.1rem)] font-light italic leading-snug text-[var(--fg)]">
                “{t.quote}”
              </p>
              <footer className="mt-8">
                <p className="font-label text-sm uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                  {t.name}
                </p>
                <p className="mt-1 font-body text-[var(--muted-fg)]">{t.title}</p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-center gap-5">
          <button
            aria-label="Previous testament"
            onClick={() => move(-1)}
            className="cursor-pointer rounded-full border border-[var(--border)] p-2.5 text-[var(--fg)] transition-colors hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-2">
            {testaments.map((_, i) => (
              <button
                key={i}
                aria-label={`Testament ${i + 1}`}
                onClick={() => setIdx(i)}
                className={
                  "h-2 w-2 cursor-pointer rounded-full transition-colors " +
                  (i === idx ? "bg-[var(--accent-brass)]" : "bg-[var(--muted)]")
                }
              />
            ))}
          </div>
          <button
            aria-label="Next testament"
            onClick={() => move(1)}
            className="cursor-pointer rounded-full border border-[var(--border)] p-2.5 text-[var(--fg)] transition-colors hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

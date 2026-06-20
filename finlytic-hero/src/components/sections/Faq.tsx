import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Plus } from "lucide-react"
import { faqs } from "@/data"

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="border-t border-[var(--border)] bg-[var(--bg-alt)] px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <header className="text-center">
          <p className="overline">Marginalia</p>
          <h2 className="mt-4 font-heading text-[clamp(2rem,5vw,3.4rem)] font-medium leading-[1.05] text-[var(--fg)]">
            Questions <span className="brass-text italic">answered in the margins</span>
          </h2>
        </header>

        <div className="brass-rule my-12 mx-auto w-full max-w-sm">
          <span className="font-label text-sm tracking-[0.4em]">❧</span>
        </div>

        <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left"
                >
                  <span className="flex items-start gap-4">
                    <span className="font-label text-sm text-[var(--accent-brass)]">
                      {["I", "II", "III", "IV", "V"][i]}
                    </span>
                    <span className="font-heading text-xl text-[var(--fg)] sm:text-2xl">
                      {f.q}
                    </span>
                  </span>
                  <Plus
                    className={
                      "h-5 w-5 shrink-0 text-[var(--accent-brass)] transition-transform duration-500 " +
                      (isOpen ? "rotate-45" : "")
                    }
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pl-9 pr-9 font-body text-lg leading-relaxed text-[var(--muted-fg)]">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

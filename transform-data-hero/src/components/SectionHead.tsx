import type { ReactNode } from "react"
import { motion } from "motion/react"

export function SectionHead({
  kicker,
  title,
  sub,
  kickerColor = "var(--color-neon)",
}: {
  kicker: string
  title: ReactNode
  sub?: string
  kickerColor?: string
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <motion.span
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.4 }}
        className="font-display mb-5 inline-block rounded-lg border-[3px] border-ink px-3 py-1 text-sm font-bold uppercase tracking-wide text-ink shadow-[4px_4px_0_0_var(--color-ink)]"
        style={{ background: kickerColor }}
      >
        {kicker}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="font-display text-[clamp(2.2rem,5.5vw,3.6rem)] font-bold leading-[0.98] tracking-[-0.035em]"
      >
        {title}
      </motion.h2>
      {sub && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mx-auto mt-5 max-w-xl text-lg font-medium leading-relaxed text-ink/70"
        >
          {sub}
        </motion.p>
      )}
    </div>
  )
}

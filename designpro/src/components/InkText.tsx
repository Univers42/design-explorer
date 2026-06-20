import { motion, useReducedMotion } from "motion/react"

/**
 * E-Ink replacement for the spec's "shiny gradient" headline.
 * Instead of a glossy sweep (off-brand for paper), the ink "draws on" the
 * sheet: an ink-black mask wipes left-to-right in hard steps, like an e-reader
 * refreshing the page. No gradient fill — pure ink on paper.
 */
export default function InkText({ children }: { children: string }) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <span className="text-ink">{children}</span>
  }

  return (
    <span className="relative inline-block text-ink">
      {/* faint pre-print ghost so layout is stable and the wipe has something to cover */}
      <span aria-hidden className="text-ink/15">
        {children}
      </span>
      <motion.span
        aria-hidden
        className="absolute inset-0 text-ink"
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 1.1, ease: [0.85, 0, 0.15, 1], delay: 0.25 }}
        style={{ WebkitClipPath: "inset(0 0% 0 0)" }}
      >
        {children}
      </motion.span>
    </span>
  )
}

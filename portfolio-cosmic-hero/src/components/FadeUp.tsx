import { type ReactNode } from "react"
import { motion } from "motion/react"

type Props = {
  children: ReactNode
  delay?: number
  className?: string
}

/**
 * Brutalist reveal: a hard, snappy snap-up (no soft easing). Triggers once
 * when scrolled into view. prefers-reduced-motion is honoured by Motion.
 */
export function FadeUp({ children, delay = 0, className }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.32, ease: [0.2, 0.9, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

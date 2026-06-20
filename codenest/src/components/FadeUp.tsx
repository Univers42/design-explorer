import { type ReactNode } from "react"
import { motion } from "motion/react"

type Props = {
  children: ReactNode
  delay?: number
  className?: string
}

/** Subtle pop-up on scroll into view; honours prefers-reduced-motion via motion. */
export function FadeUp({ children, delay = 0, className }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

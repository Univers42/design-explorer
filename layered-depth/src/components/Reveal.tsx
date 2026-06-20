import { motion } from "motion/react"
import type { ReactNode } from "react"

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

/** Subtle fade-up on scroll-into-view. Respects reduced motion via the CSS reset. */
export function Reveal({ children, className, delay = 0, y = 26 }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

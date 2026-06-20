import type { ReactNode } from "react"
import { motion } from "motion/react"

type Props = {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

/** Scroll-triggered fade/translate. Respects prefers-reduced-motion via CSS. */
export function Reveal({ children, delay = 0, y = 24, className }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

import { motion } from "motion/react"
import type { ReactNode } from "react"

type FadeInProps = {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  once?: boolean
}

/** Spec-driven entrance: fade + translate, used across the page. */
export function FadeIn({ children, delay = 0, y = 24, className, once = true }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.3 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Variant that fires immediately on mount (hero). */
export function FadeInNow({ children, delay = 0, y = 24, className }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

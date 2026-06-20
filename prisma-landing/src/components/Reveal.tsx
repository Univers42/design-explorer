import { motion } from "motion/react"
import type { ReactNode } from "react"

const ease = [0.16, 1, 0.3, 1] as const

/** Pop-in reveal with a little chaos rotation. */
export function Reveal({
  children,
  delay = 0,
  rotate = 0,
  y = 28,
  className,
}: {
  children: ReactNode
  delay?: number
  rotate?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, rotate: rotate * 1.6, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, rotate, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

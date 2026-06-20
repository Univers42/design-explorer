import { motion } from "motion/react"
import type { ReactNode } from "react"

export function FadeUp({
  children,
  delay = 0,
  className,
  rotate = 0,
}: {
  children: ReactNode
  delay?: number
  className?: string
  rotate?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28, rotate: rotate - 6, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotate, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, type: "spring", stiffness: 140, damping: 16 }}
    >
      {children}
    </motion.div>
  )
}

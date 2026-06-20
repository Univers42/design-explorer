import type { ReactNode } from "react"
import { motion } from "motion/react"

/** Gentle spring fade-up used to stagger sections into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, type: "spring", bounce: 0.32 }}
    >
      {children}
    </motion.div>
  )
}

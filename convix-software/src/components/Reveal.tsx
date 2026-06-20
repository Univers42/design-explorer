import { motion } from "motion/react"
import type { ReactNode } from "react"

/* Scroll-reveal used across feature cards & sections (icon/section animations
   on scroll — a Feature-Rich Showcase signature). Respects reduced-motion via
   motion's own handling + our CSS guard. */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"

type RevealProps = {
  children: ReactNode
  /** stagger delay in seconds */
  delay?: number
  /** travel distance in px */
  y?: number
  className?: string
  as?: "div" | "section" | "li" | "span"
}

/**
 * Scroll-triggered narrative reveal — the core motion primitive of the
 * "Storytelling-Driven" style. Each block enters as the reader scrolls it
 * into view, so the page reads like chapters turning. Honours reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] as typeof motion.div

  return (
    <MotionTag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </MotionTag>
  )
}

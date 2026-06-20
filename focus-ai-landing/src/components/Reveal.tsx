import { type ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

type Dir = "up" | "down" | "left" | "right" | "scale"

const offsets: Record<Dir, { x?: number; y?: number; scale?: number }> = {
  up: { y: 36 },
  down: { y: -36 },
  left: { x: 48 },
  right: { x: -48 },
  scale: { scale: 0.9 },
}

/**
 * Scroll-triggered entrance animation (Intersection Observer under the hood
 * via motion's whileInView). Honours prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  dir = "up",
  as = "div",
}: {
  children: ReactNode
  className?: string
  delay?: number
  dir?: Dir
  as?: "div" | "section" | "li" | "span"
}) {
  const reduce = useReducedMotion()
  const off = offsets[dir]
  const MotionTag = motion[as] as typeof motion.div

  if (reduce) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={cn(className)}
      initial={{ opacity: 0, ...off }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  )
}

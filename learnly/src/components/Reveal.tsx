import { useRef, type ReactNode } from "react"
import { motion, useInView } from "motion/react"
import { cn } from "@/lib/utils"

type Dir = "up" | "down" | "left" | "right" | "none"

const offset: Record<Dir, { x: number; y: number }> = {
  up: { x: 0, y: 36 },
  down: { x: 0, y: -28 },
  left: { x: 48, y: 0 },
  right: { x: -48, y: 0 },
  none: { x: 0, y: 0 },
}

type Props = {
  children: ReactNode
  delay?: number
  from?: Dir
  className?: string
  /** scroll-triggered reveal — fires once when ~20% in view */
  amount?: number
}

/** Storytelling scroll-triggered reveal — narrative beats fade up as you read. */
export function Reveal({ children, delay = 0, from = "up", className, amount = 0.2 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount })
  const o = offset[from]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: o.x, y: o.y }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: o.x, y: o.y }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}

import { type ReactNode, useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

/**
 * A parallax depth layer. `speed` controls how far it travels relative to the
 * scroll progress through its own region — used to stack 3-5 layers per scene.
 */
export function Parallax({
  children,
  className,
  speed = 0.4,
}: {
  children: ReactNode
  className?: string
  speed?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], [120 * speed, -120 * speed])

  return (
    <div ref={ref} className={cn(className)}>
      <motion.div style={reduce ? undefined : { y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  )
}

import { useRef, type ReactNode } from "react"
import { motion, useInView } from "motion/react"

type Props = {
  children: ReactNode
  delay?: number
  className?: string
}

/** Fades + drops in from above (y:-20 → 0) on entering view, once (spec). */
export function FadeDown({ children, delay = 0, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

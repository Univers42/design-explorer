import { useRef, type ReactNode } from "react"
import { motion, useInView } from "motion/react"

type Props = {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

/** Soft fade + rise into view, once. Respects reduced-motion via motion defaults. */
export function Reveal({ children, delay = 0, y = 24, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

import { useRef, type ReactNode } from "react"
import { motion, useInView } from "motion/react"

type Props = {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

/** Calm, ambient fade-up reveal — once on entering view. */
export function Reveal({ children, delay = 0, y = 16, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

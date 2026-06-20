import { useRef, type ReactNode } from "react"
import { motion, useScroll, useTransform } from "motion/react"

type Props = {
  children: ReactNode
  /** how far the layer drifts (px) across its scroll range — depth */
  distance?: number
  className?: string
}

/** Layered parallax depth — background story shapes move slower than foreground. */
export function Parallax({ children, distance = 80, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance])

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}

import { type ReactNode } from "react"
import { motion, type Variants } from "motion/react"

const variants: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
}

type Props = {
  children: ReactNode
  delay?: number
  className?: string
  /** Animate on mount (hero) vs scroll-trigger (sections). */
  immediate?: boolean
}

/**
 * FadeUp (per spec): blur-up reveal. `immediate` animates on mount;
 * otherwise it triggers once when scrolled into view.
 */
export function FadeUp({ children, delay = 0, className, immediate = false }: Props) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: { once: true, margin: "-60px" } })}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  )
}

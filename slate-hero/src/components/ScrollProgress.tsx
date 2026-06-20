import { useScroll, useSpring, motion } from "motion/react"

/** Top scroll-progress bar — a small but constant Motion-Driven signal. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })
  return (
    <motion.div
      className="scroll-progress fixed inset-x-0 top-0 z-[60] h-[3px]"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}

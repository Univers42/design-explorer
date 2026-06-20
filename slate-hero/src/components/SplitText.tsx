import { useMemo } from "react"
import { motion, useReducedMotion } from "motion/react"

type AnimState = { opacity?: number; y?: number }

type Props = {
  text: string
  tag?: "h1" | "h2" | "p" | "span"
  /** per-char stagger, in ms (spec passes delay={60}) */
  delay?: number
  /** per-char duration, in seconds */
  duration?: number
  ease?: string | number[]
  from?: AnimState
  to?: AnimState
  threshold?: number
  rootMargin?: string
  textAlign?: "left" | "center" | "right"
  className?: string
}

/**
 * Motion-driven SplitText: splits text into characters and animates each on
 * scroll-into-view entrance with a per-char stagger — the showpiece motion of
 * the hero. Implemented with `motion/react` (per project conventions) instead
 * of GSAP, but honours the spec's props (delay/duration/ease/from/to/threshold).
 */
export function SplitText({
  text,
  tag = "h1",
  delay = 60,
  duration = 0.8,
  ease = [0.16, 1, 0.3, 1],
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "0px",
  textAlign = "center",
  className,
}: Props) {
  const reduced = useReducedMotion()
  const chars = useMemo(() => Array.from(text), [text])

  const MotionTag = motion[tag] as typeof motion.h1

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduced ? 0 : delay / 1000 },
    },
  }

  const child = {
    hidden: reduced ? { opacity: 1, y: 0 } : { opacity: from.opacity ?? 0, y: from.y ?? 40 },
    visible: {
      opacity: to.opacity ?? 1,
      y: to.y ?? 0,
      transition: { duration: reduced ? 0 : duration, ease: ease as number[] },
    },
  }

  return (
    <MotionTag
      className={className}
      style={{ display: "block", textAlign }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: threshold, margin: rootMargin }}
      aria-label={text}
    >
      {chars.map((ch, i) => (
        <motion.span
          key={i}
          variants={child}
          aria-hidden="true"
          style={{ display: "inline-block", whiteSpace: "pre" }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </MotionTag>
  )
}

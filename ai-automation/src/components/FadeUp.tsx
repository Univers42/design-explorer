import { motion } from "motion/react"
import type { CSSProperties, ReactNode } from "react"

type Tag = "div" | "section" | "span" | "h1" | "h2" | "h3" | "p" | "nav" | "li" | "a"

const MAP = {
  div: motion.div,
  section: motion.section,
  span: motion.span,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  nav: motion.nav,
  li: motion.li,
  a: motion.a,
} as const

export function FadeUp({
  children,
  delay = 0,
  duration = 0.7,
  y = 24,
  className,
  style,
  as = "div",
  once = true,
  ...rest
}: {
  children: ReactNode
  delay?: number
  duration?: number
  y?: number
  className?: string
  style?: CSSProperties
  as?: Tag
  once?: boolean
  [key: string]: unknown
}) {
  const Comp = MAP[as]
  return (
    <Comp
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

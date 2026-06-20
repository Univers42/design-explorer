import { useRef, type CSSProperties } from "react"
import { motion, useInView, type Variants } from "motion/react"
import { cn } from "@/lib/utils"

type Props = {
  text: string
  className?: string
  style?: CSSProperties
}

const child: Variants = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: { duration: 0.3, delay: i * 0.03 },
  }),
}

/** Splits text into characters that fade in, staggered by 0.03s each (spec). */
export function StaggeredFade({ text, className, style }: Props) {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true })
  const letters = Array.from(text)

  return (
    <motion.h1
      ref={ref}
      style={style}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={cn(
        "font-serif text-3xl text-center sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-tight tracking-tight-custom",
        className
      )}
    >
      {letters.map((ch, i) => (
        <motion.span key={i} custom={i} variants={child}>
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </motion.h1>
  )
}

import { type ReactNode } from "react"
import { motion } from "motion/react"

/** BlurIn: opacity 0->1, blur 10px->0, y 20->0 (per spec). */
export function BlurIn({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Pop-in with a tiny rotate — playful Memphis entrance. */
export function PopIn({
  children,
  delay = 0,
  className,
  rotate = -3,
}: {
  children: ReactNode
  delay?: number
  className?: string
  rotate?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.85, rotate: rotate * 2 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 200, damping: 16, delay }}
    >
      {children}
    </motion.div>
  )
}

/** SplitText: splits by words, staggers each word (y:40->0, opacity 0->1). */
export function SplitText({
  text,
  className,
  wordClassName,
  delayStart = 0,
}: {
  text: string
  className?: string
  wordClassName?: string
  delayStart?: number
}) {
  const words = text.split(" ")
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className={"inline-block " + (wordClassName ?? "")}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: delayStart + i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

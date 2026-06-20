import * as React from "react"
import { motion } from "motion/react"

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** Section heading rendered like a CLI command echo. */
export function SectionHead({
  kicker,
  title,
  sub,
}: {
  kicker: string
  title: string
  sub?: string
}) {
  return (
    <Reveal className="mb-12 text-center">
      <p className="mb-3 text-xs uppercase tracking-[0.35em] text-green-dim">
        <span className="text-green">$</span> {kicker}
      </p>
      <h2 className="text-3xl font-bold text-green glow sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {sub && (
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground md:text-base">
          {sub}
        </p>
      )}
    </Reveal>
  )
}

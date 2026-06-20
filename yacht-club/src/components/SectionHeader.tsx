import { motion } from "motion/react"

type Props = {
  eyebrow: string
  title: string
  intro?: string
}

export function SectionHeader({ eyebrow, title, intro }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-3xl"
    >
      <p className="font-geist text-xs uppercase tracking-[0.35em] text-gold md:text-sm">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-5xl leading-[0.92] drop-shadow-xl md:text-7xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 max-w-xl text-base leading-relaxed tracking-wide text-foreground/65">
          {intro}
        </p>
      )}
    </motion.div>
  )
}

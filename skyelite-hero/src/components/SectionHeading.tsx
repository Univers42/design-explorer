import { motion } from "motion/react"
import { cn } from "@/lib/utils"

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  subtitle?: string
  align?: "center" | "left"
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-[2.7rem] md:leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base text-ink-soft md:text-lg">{subtitle}</p>
      )}
    </motion.div>
  )
}

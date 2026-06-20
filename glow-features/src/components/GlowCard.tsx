import { motion, useReducedMotion } from "motion/react"
import type { LucideIcon } from "lucide-react"

type GlowCardProps = {
  title: string
  description: string
  icon: LucideIcon
  gradient: string
  index: string
  delay?: number
}

/**
 * The glowing feature card — built to the product spec exactly:
 *  - blurred gradient glow behind the card
 *  - foreground card with an 8px gradient border via the
 *    padding-box / border-box background-clip technique
 *  - Framer Motion entrance (opacity/y) driven by scroll-into-view
 */
export function GlowCard({
  title,
  description,
  icon: Icon,
  gradient,
  index,
  delay = 0,
}: GlowCardProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
      className="relative mx-auto flex w-full max-w-[260px] flex-col items-start justify-start md:max-w-[300px] group"
    >
      {/* Glow background (crucial) */}
      <div
        className="pointer-events-none absolute h-[260px] w-full rounded-[40px] opacity-60 transition-opacity duration-500 group-hover:opacity-90 md:h-[300px]"
        style={{ background: gradient, filter: "blur(45px)" }}
        aria-hidden
      />

      {/* Foreground card with gradient border (crucial) */}
      <div
        className="relative z-10 h-[260px] self-stretch overflow-hidden rounded-[40px] transition-transform duration-500 group-hover:-translate-y-1.5 md:h-[300px]"
        style={{
          border: "8px solid transparent",
          background: `linear-gradient(#1A1A1C, #1A1A1C) padding-box, ${gradient} border-box`,
        }}
      >
        <div className="flex h-full w-full flex-col justify-between p-7">
          <div className="flex items-start justify-between">
            <div className="text-white/90">
              <Icon size={32} strokeWidth={2.5} />
            </div>
            <span className="font-mono text-xs tracking-[0.3em] text-white/35">
              {index}
            </span>
          </div>
          <div>
            <h3 className="mb-3 text-xl font-medium tracking-tight text-white">
              {title}
            </h3>
            <p className="text-[14px] font-normal leading-[1.6] text-gray-400 selection:bg-white/20">
              {description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

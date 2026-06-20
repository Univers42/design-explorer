import { motion } from "motion/react"
import { Nav } from "./Nav"
import { VideoBg } from "./VideoBg"

const wordSpring = { type: "spring" as const, stiffness: 180, damping: 14 }

function Word({
  children,
  className,
  delay,
}: {
  children: string
  className: string
  delay: number
}) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 60, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ ...wordSpring, delay }}
      whileHover={{ scale: 1.04, rotate: -1 }}
      className={`hero-title absolute select-none text-[14vw] font-medium text-white md:text-[13vw] ${className}`}
    >
      {children}
    </motion.h1>
  )
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      <VideoBg />

      {/* darkening + tint so text stays legible over any frame */}
      <div className="pointer-events-none absolute inset-0 bg-black/45" />

      <Nav />

      <div className="relative h-full w-full">
        <Word className="left-4 top-[18%] md:left-10" delay={0.05}>
          protect
        </Word>
        <Word className="right-4 top-[38%] md:right-10" delay={0.15}>
          your
        </Word>
        <Word className="left-[18%] top-[58%] md:left-[28%]" delay={0.25}>
          data
        </Word>

        {/* description */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="absolute left-6 top-[46%] max-w-[240px] text-[15px] leading-snug text-white/90 md:left-10"
        >
          we guard your data with utmost care, empowering you with privacy
          everywhere.
        </motion.p>

        {/* stat — top right */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="absolute right-6 top-[14%] md:right-24"
        >
          <div className="flex items-center justify-end gap-3">
            <span className="hidden h-px w-24 rotate-[20deg] bg-white/40 md:block" />
            <span className="text-4xl font-medium tracking-tight md:text-5xl">
              +65k
            </span>
          </div>
          <p className="mt-1 text-right text-xs text-white/70 md:text-sm">
            startups use
          </p>
        </motion.div>

        {/* stat — bottom left */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="absolute bottom-20 left-6 md:bottom-24 md:left-20"
        >
          <div className="flex items-center gap-3">
            <span className="text-4xl font-medium tracking-tight md:text-5xl">
              +1.5b
            </span>
            <span className="hidden h-px w-24 rotate-[-20deg] bg-white/40 md:block" />
          </div>
          <p className="mt-1 text-xs text-white/70 md:text-sm">
            gb data was protected
          </p>
        </motion.div>

        {/* stat — bottom right */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="absolute bottom-16 right-6 md:bottom-20 md:right-20"
        >
          <div className="flex items-center justify-end gap-3">
            <span className="hidden h-px w-24 rotate-[-20deg] bg-white/40 md:block" />
            <span className="text-4xl font-medium tracking-tight md:text-5xl">
              +300k
            </span>
          </div>
          <p className="mt-1 text-right text-xs text-white/70 md:text-sm">
            downloads
          </p>
        </motion.div>
      </div>

      {/* bottom gradient overlay */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-black" />
    </section>
  )
}

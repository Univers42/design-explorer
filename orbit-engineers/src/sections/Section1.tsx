import { motion } from "motion/react"
import { ArrowRight, ChevronDown } from "lucide-react"

const EASE = [0.22, 1, 0.36, 1] as const

export function Section1({ onGo }: { onGo: (i: number) => void }) {
  return (
    <motion.section
      key="s1"
      initial={{ opacity: 0, y: 80, scale: 1.08, filter: "blur(14px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -80, scale: 0.95, filter: "blur(10px)" }}
      transition={{ duration: 0.9, ease: EASE }}
      className="relative flex h-full w-full flex-col items-center justify-center gap-10 px-6 sm:px-10 md:flex-row md:items-center md:justify-between md:gap-16"
    >
      {/* Left: heading */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
        className="max-w-2xl"
      >
        <p className="mb-5 font-mono text-[11px] uppercase tracking-widest-3 text-primary">
          Mission Statement / 02
        </p>
        <h2
          className="text-4xl font-light leading-[0.95] text-glow sm:text-5xl lg:text-6xl"
          style={{ letterSpacing: "-2px" }}
        >
          Spatial Vision
          <br />
          at Your Command
        </h2>
        <p className="mt-7 max-w-md text-base font-light leading-relaxed text-white/70">
          We architect orbital systems for defence, research and commercial
          operators — from constellation design to ground-segment control. Move
          your cursor and feel the instrument respond.
        </p>
      </motion.div>

      {/* Center: CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8, ease: EASE }}
        className="shrink-0"
      >
        <button
          type="button"
          onClick={() => onGo(2)}
          data-magnetic
          data-cursor="ENGAGE"
          className="group inline-flex items-center gap-3 rounded-full bg-foreground px-8 py-4 text-xs font-semibold uppercase tracking-widest-2 text-background outline-none transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring"
        >
          Begin Your Mission
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </button>
      </motion.div>

      {/* Right: "Why We Are" + status dots */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.45, duration: 0.8, ease: EASE }}
        className="flex items-center gap-5"
      >
        <span className="hidden font-mono text-[10px] uppercase tracking-widest-3 text-white/60 [writing-mode:vertical-rl] lg:block">
          Why We Are
        </span>
        <div className="flex flex-col gap-2.5">
          {[true, false, false, false].map((filled, i) => (
            <span
              key={i}
              className={
                filled
                  ? "size-2.5 rounded-full bg-primary shadow-[0_0_12px_hsl(199_89%_60%/0.8)]"
                  : "size-2.5 rounded-full border border-white/40"
              }
              aria-hidden
            />
          ))}
        </div>
      </motion.div>

      {/* bottom bar */}
      <div className="absolute inset-x-6 bottom-7 flex items-center justify-between sm:inset-x-10">
        <button
          type="button"
          onClick={() => onGo(0)}
          data-cursor="BACK"
          className="flex items-center gap-2 text-xs uppercase tracking-widest-2 text-white/80 outline-none transition-colors hover:text-primary focus-visible:text-primary"
        >
          <ChevronDown className="size-4 rotate-180" />
          Back to top
        </button>
        <span className="hidden font-mono text-[10px] uppercase tracking-widest-2 text-white/55 sm:block">
          Orbital Solutions · Built in Low Earth Orbit
        </span>
        <button
          type="button"
          onClick={() => onGo(2)}
          data-cursor="NEXT"
          className="flex items-center gap-2 text-xs uppercase tracking-widest-2 text-white/80 outline-none transition-colors hover:text-primary focus-visible:text-primary"
        >
          Insights
          <ArrowRight className="size-4" />
        </button>
      </div>
    </motion.section>
  )
}

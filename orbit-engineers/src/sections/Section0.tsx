import { motion } from "motion/react"
import { ChevronDown, Orbit } from "lucide-react"

const EASE = [0.22, 1, 0.36, 1] as const

export function Section0({ onGo }: { onGo: (i: number) => void }) {
  return (
    <motion.section
      key="s0"
      initial={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.92, filter: "blur(12px)", y: -60 }}
      transition={{ duration: 0.8, ease: EASE }}
      className="relative flex h-full w-full flex-col items-center justify-center px-6"
    >
      {/* decorative vertical HUD lines on the edges */}
      <div className="hud-line pointer-events-none absolute left-6 top-[1.5rem] hidden h-[calc(100%-3rem)] w-px sm:left-10 sm:block" />
      <div className="hud-line pointer-events-none absolute right-6 top-[1.5rem] hidden h-[calc(100%-3rem)] w-px sm:right-10 sm:block" />

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.7, ease: EASE }}
        className="mb-6 font-mono text-[11px] uppercase tracking-widest-3 text-primary"
      >
        Space Engineering Consultancy · Est. Low Earth Orbit
      </motion.p>

      <h1
        className="max-w-4xl text-center text-2xl font-normal leading-tight text-glow sm:text-3xl md:text-4xl lg:text-5xl"
        style={{ letterSpacing: "-3px" }}
      >
        Unlock Tactical
        <br />
        Excellence through Space
        <br />
        Engineering
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.7, ease: EASE }}
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        <button
          type="button"
          onClick={() => onGo(1)}
          data-magnetic
          data-cursor="LAUNCH"
          className="rounded-full bg-foreground px-8 py-3.5 text-xs font-semibold uppercase tracking-widest-2 text-background outline-none transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring"
        >
          Begin Your Mission
        </button>
        <button
          type="button"
          onClick={() => onGo(2)}
          data-cursor="VIEW"
          className="rounded-full border border-white/35 px-8 py-3.5 text-xs font-semibold uppercase tracking-widest-2 text-white outline-none transition-colors hover:border-primary hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
        >
          Our Capabilities
        </button>
      </motion.div>

      {/* bottom bar */}
      <div className="absolute inset-x-6 bottom-7 flex items-end justify-between sm:inset-x-10">
        <button
          type="button"
          onClick={() => onGo(1)}
          data-cursor="SCROLL"
          className="flex items-center gap-2 text-xs uppercase tracking-widest-2 text-white/80 outline-none transition-colors hover:text-primary focus-visible:text-primary"
        >
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="size-4" />
          </motion.span>
          Scroll to explore
        </button>
        <Orbit className="size-7 text-primary opacity-60" strokeWidth={1.4} aria-hidden />
      </div>
    </motion.section>
  )
}

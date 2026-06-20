import { motion } from "motion/react"
import { ArrowRight, Play } from "lucide-react"
import { VideoBg } from "./VideoBg"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-center overflow-hidden">
      <VideoBg
        src="/hero.mp4"
        overlayClassName="bg-gradient-to-b from-[#08080a]/70 via-[#08080a]/55 to-[#08080a]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-volt backdrop-blur"
        >
          <span className="size-1.5 animate-pulse rounded-full bg-volt" />
          NEW · VOLT RACE — CARBON SERIES 2026
        </motion.div>

        <h1 className="max-w-4xl text-balance text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
          >
            Engineered
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
          >
            to <span className="font-serif italic text-volt">move</span> fast.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.28 }}
          className="mt-7 max-w-xl text-lg text-muted-foreground sm:text-xl"
        >
          A carbon-plated propulsion system wrapped in featherweight knit. Less
          energy lost. More ground gained. This is VOLT.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.4 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="#buy"
            className="group inline-flex items-center gap-2 rounded-full bg-volt px-7 py-3.5 text-base font-bold text-[#08080a] transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Shop the drop
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#showcase"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-base font-semibold text-foreground backdrop-blur transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
          >
            <Play className="size-4 fill-current" />
            See it move
          </a>
        </motion.div>
      </div>

      {/* Scrolling marquee strip */}
      <div className="relative z-10 mt-auto border-y border-white/10 bg-[#08080a]/40 py-4 backdrop-blur">
        <div className="flex w-max marquee-track will-change-transform">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
              {[
                "CARBON PROPULSION",
                "184G FEATHERWEIGHT",
                "−38% ENERGY LOSS",
                "500KM+ DURABILITY",
                "RACE-DAY TUNED",
                "30% RECLAIMED",
              ].map((t) => (
                <span key={t} className="flex items-center text-sm font-bold tracking-widest text-muted-foreground">
                  <span className="px-8">{t}</span>
                  <span className="size-1.5 rounded-full bg-volt" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

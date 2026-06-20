import { motion } from "motion/react"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { VideoBg } from "@/components/VideoBg"
import { STATS } from "@/data"

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden"
    >
      <VideoBg src="/hero-bg.mp4" />

      {/* Layered warm overlays for depth + legibility */}
      <div className="absolute inset-0 z-[1] bg-[#0e0c0a]/55" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#0e0c0a]/70 via-transparent to-[#0e0c0a]" />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_50%_30%,rgba(201,163,107,0.12),transparent_55%)]" />
      <div className="grain absolute inset-0 z-[1]" />

      {/* Floating slab — the literal "layered depth" centrepiece */}
      <motion.img
        src="/slab.png"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 0.85, y: 0, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="pointer-events-none absolute left-1/2 top-1/2 z-[2] hidden w-[min(46vw,560px)] -translate-x-1/2 -translate-y-[42%] drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)] md:block"
        style={{ animation: "qx-drift-1 24s ease-in-out infinite alternate" }}
      />

      <div className="relative z-[3] mx-auto w-full max-w-7xl px-5 pt-28 pb-16 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-6 flex items-center gap-3 text-xs tracking-[0.4em] text-brass uppercase"
        >
          <span className="h-px w-10 bg-brass/60" />
          Architecture Studio — Est. 2009
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl font-display text-[clamp(2.6rem,8vw,6.2rem)] leading-[0.95] tracking-tight text-balance"
        >
          <span className="block text-bone">Spaces composed</span>
          <span className="block text-gradient-brass">in layered depth.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-7 max-w-xl text-lg leading-relaxed text-bone/75"
        >
          Qelora designs buildings as planes of light, mass and shadow — slow to
          reveal, built to hold time. From first survey to final key.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex h-12 cursor-pointer items-center gap-2 rounded-sm bg-brass px-7 text-sm font-medium tracking-wide text-ink transition-all hover:bg-brass-soft focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e0c0a] focus-visible:outline-none"
          >
            View selected works
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#approach"
            className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-sm border border-white/20 px-7 text-sm tracking-wide text-bone transition-all hover:border-brass/60 hover:text-brass focus-visible:ring-2 focus-visible:ring-brass focus-visible:outline-none"
          >
            Our approach
          </a>
        </motion.div>

        {/* Stat strip */}
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="font-display text-3xl text-bone">{s.value}</dt>
              <dd className="mt-1 text-xs leading-snug tracking-wide text-bone/55">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <a
        href="#studio"
        aria-label="Scroll to studio"
        className="absolute bottom-6 left-1/2 z-[3] hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-2 text-bone/50 transition-colors hover:text-brass sm:flex"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ArrowDown className="size-4 animate-bounce" />
      </a>
    </section>
  )
}

import { motion } from "motion/react"
import { Film, Play, ArrowDownRight } from "lucide-react"
import { FilmVideo } from "@/components/FilmVideo"

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32">
      {/* film leader strip across the very top */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-7 bg-film sprockets opacity-90" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ---- copy ---- */}
        <div className="relative">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="ticket inline-flex items-center gap-2 rounded-sm bg-cream-deep/60 px-3 py-1.5 font-type text-[11px] uppercase tracking-[0.28em] text-ink-soft"
          >
            <Film className="h-3.5 w-3.5 text-rust" />
            Nexora Features — Reel No. 09
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="mt-6 font-display text-[2.7rem] leading-[0.98] text-ink sm:text-6xl lg:text-[4.4rem]"
          >
            Curiosity-led tools for{" "}
            <span
              className="vhs text-rust"
              data-text="truth-seeking minds."
            >
              truth-seeking minds.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18 }}
            className="mt-5 max-w-md font-body text-lg leading-relaxed text-ink-soft"
          >
            Ask with confidence. Powered by AI, developed like film. Nexora turns
            every question into a frame worth keeping — warm, deliberate, and
            true.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => scrollTo("contact")}
              className="stamp-btn group inline-flex cursor-pointer items-center gap-2 rounded-sm bg-ink px-6 py-3 font-type text-sm uppercase tracking-[0.18em] text-cream"
            >
              Start Using Nexora
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
            <button
              onClick={() => scrollTo("showcase")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-sm border-2 border-ink/35 px-5 py-3 font-type text-sm uppercase tracking-[0.18em] text-ink transition-colors hover:border-rust hover:text-rust"
            >
              <Play className="h-4 w-4" />
              Roll the reel
            </button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-x-10 gap-y-4"
          >
            {[
              ["35mm", "of pure signal"],
              ["1.2M", "frames asked"],
              ["AA", "contrast & legibility"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl text-rust">{n}</dt>
                <dd className="font-type text-[11px] uppercase tracking-[0.2em] text-ink-soft">
                  {l}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* ---- hero polaroid footage ---- */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -2.5 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* back stacked polaroid for depth */}
          <div className="polaroid absolute inset-0 rotate-[5deg] bg-cream-deep" aria-hidden />
          <div className="polaroid relative -rotate-1">
            <FilmVideo
              src="/nexora-hero.mp4"
              className="scanlines aspect-[4/5] w-full rounded-sm"
            />
            <div className="mt-3 flex items-center justify-between">
              <span className="polaroid-caption text-sm">found in curiosity</span>
              <span className="polaroid-caption text-xs text-rust">04·27·’74</span>
            </div>
          </div>

          {/* taped corner accent */}
          <div className="absolute -left-6 -top-4 h-10 w-20 rotate-[-18deg] bg-pink/60 shadow-sm" aria-hidden />
        </motion.div>
      </div>
    </section>
  )
}

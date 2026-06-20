import { useRef, useState } from "react"
import { motion } from "motion/react"
import { ArrowRight, PlayCircle, Star } from "lucide-react"
import { STATS } from "@/data"

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="start" className="relative h-screen min-h-[680px] overflow-hidden">
      {/* Video background — full viewport, object-cover (spec). */}
      <video
        ref={videoRef}
        src="/skyelite-hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Animated gradient fallback (covered once video fires 'playing'). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,#dbeafe_0%,#cbd5e1_45%,#94a3b8_100%)] transition-opacity duration-700"
        style={{ opacity: playing ? 0 : 1 }}
      />

      {/* Light scrims so the ink headline reads cleanly. */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/20 to-white/85" />
      <div className="absolute inset-0 grid-lines opacity-40" />

      <div className="relative flex h-full flex-col">
        <div className="flex flex-1 items-center justify-center px-6">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-1.5 text-xs font-semibold tracking-wider text-ink-soft backdrop-blur-sm"
            >
              <Star className="h-3.5 w-3.5 fill-gold text-gold" />
              PRIVATE JETS — RATED 4.9/5 BY 3,200+ FLYERS
            </motion.div>

            {/* Overlapping two-line display headline (spec). */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="select-none font-sans font-normal leading-none tracking-tighter"
            >
              <span className="block text-6xl text-ink-muted md:text-7xl lg:text-8xl">
                Premium.
              </span>
              <span className="-mt-3 block text-6xl font-medium text-ink md:text-7xl lg:text-8xl">
                Accessible.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mx-auto mt-6 max-w-2xl text-lg text-ink-soft md:text-xl"
            >
              On-demand charter, flat all-in pricing and a 24/7 human concierge.
              Your dedication deserves recognition — fly like it.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4"
            >
              <button
                onClick={() => scrollTo("#features")}
                className="group inline-flex items-center gap-2 rounded-full bg-white/80 px-6 py-3 text-sm font-semibold text-ink shadow-sm ring-1 ring-ink/10 backdrop-blur-sm transition-colors hover:bg-white"
              >
                <PlayCircle className="h-4 w-4" />
                Discover
              </button>
              <button
                onClick={() => scrollTo("#contact")}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(32,42,54,0.35)] transition-colors hover:bg-[#1a2229]"
              >
                Book Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </motion.div>
          </div>
        </div>

        {/* Floating stat strip — feature-rich, dense, info-forward. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mx-auto mb-8 w-full max-w-5xl px-6"
        >
          <div className="grid grid-cols-2 divide-ink/10 rounded-2xl border border-ink/10 bg-white/80 p-2 backdrop-blur-md sm:grid-cols-4 sm:divide-x">
            {STATS.map((s) => (
              <div key={s.label} className="px-4 py-3 text-center">
                <div className="text-2xl font-bold tracking-tight text-ink md:text-3xl">
                  {s.value}
                </div>
                <div className="mt-0.5 text-xs font-medium uppercase tracking-wide text-ink-muted">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

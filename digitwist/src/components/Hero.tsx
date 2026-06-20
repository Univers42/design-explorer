import { motion } from "motion/react"
import { ArrowRight, Play } from "lucide-react"
import { HlsVideoBg } from "./HlsVideoBg"
import { stats } from "@/data"

const VIDEO_SRC =
  "https://stream.mux.com/T6oQJQ02cQ6N01TR6iHwZkKFkbepS34dkkIc9iukgy400g.m3u8"

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden bg-black text-white"
    >
      {/* Chromatic video background + animated RGB fallback */}
      <HlsVideoBg src={VIDEO_SRC} />

      {/* Darkening + grid overlays */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      <div className="dt-grid absolute inset-0 opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />

      {/* Channel-split glow blobs */}
      <div className="pointer-events-none absolute left-[18%] top-[-18%] h-[520px] w-[520px] rounded-full bg-chan-r/20 blur-[130px] mix-blend-screen" />
      <div className="pointer-events-none absolute bottom-[-12%] right-[16%] h-[480px] w-[480px] rounded-full bg-chan-b/25 blur-[130px] mix-blend-screen" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 pt-28 pb-20 text-center">
        {/* Eyebrow tag */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="rgb-frame inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.3em] text-white/80">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-chan-g" />
            AI website builder
          </span>
        </motion.div>

        {/* Pre-headline — serif */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rgb-split font-display text-3xl leading-[1.1] text-white sm:text-5xl lg:text-[52px]"
        >
          Design at the speed of thought
        </motion.p>

        {/* Main glitch headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 font-sans text-6xl font-semibold leading-[0.9] tracking-tighter sm:text-8xl lg:text-[140px]"
        >
          <span className="glitch rgb-split-strong" data-text="Build Faster">
            Build Faster
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 max-w-xl text-lg leading-[1.65] text-white/70 sm:text-xl"
        >
          Create fully functional, SEO-optimized websites in seconds with
          DigiTwist's chromatic AI engine. Prompt it. Twist it. Ship it.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#contact"
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-lg font-medium text-[#0a0400] transition-all hover:scale-105 hover:shadow-[0_0_28px_rgba(0,229,255,0.45)]"
          >
            Start building free
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-chan-b transition-colors group-hover:bg-chan-r">
              <ArrowRight className="size-5 text-white" />
            </span>
          </a>
          <a
            href="#showcase"
            className="rgb-frame glitch-hover inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-lg font-medium text-white transition-colors hover:text-cyan"
          >
            <Play className="size-4" /> See examples
          </a>
        </motion.div>

        {/* Stat row */}
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-black/40 px-4 py-6 backdrop-blur-sm">
              <dt className="rgb-split font-display text-3xl text-white sm:text-4xl">
                {s.value}
              </dt>
              <dd className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Bottom RGB seam */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-chan-r via-chan-g to-chan-b opacity-60" />
    </section>
  )
}

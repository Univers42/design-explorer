import { motion } from "motion/react"
import { Sparkles, Star, Zap } from "lucide-react"
import { HlsVideoBg } from "./HlsVideoBg"
import { WaitlistForm } from "./WaitlistForm"

const HLS_SRC =
  "https://stream.mux.com/kimF2ha9zLrX64H00UgLGPflCzNtl1T0215MlAmeOztv8.m3u8"

function Sparkle({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <Star
      className={`sparkle ${className ?? ""}`}
      style={{ animationDelay: `${delay}s` }}
      fill="currentColor"
      strokeWidth={0}
    />
  )
}

export function Hero() {
  return (
    <section className="scanlines relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-16">
      <HlsVideoBg src={HLS_SRC} />

      {/* retro perspective grid floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45vh]">
        <div className="y2k-grid absolute inset-0" />
      </div>

      {/* sparkles */}
      <Sparkle className="left-[12%] top-[22%] h-5 w-5 text-[#00ffff]" delay={0} />
      <Sparkle className="right-[16%] top-[30%] h-7 w-7 text-[#ff69b4]" delay={0.8} />
      <Sparkle className="left-[20%] bottom-[28%] h-4 w-4 text-white" delay={1.4} />
      <Sparkle className="right-[24%] bottom-[34%] h-6 w-6 text-[#c77dff]" delay={0.4} />
      <Sparkle className="left-[46%] top-[14%] h-4 w-4 text-[#00ffff]" delay={1.1} />

      {/* spinning chrome disc */}
      <div className="pointer-events-none absolute right-6 top-28 hidden md:block">
        <div className="spin-slow grid h-24 w-24 place-items-center rounded-full bg-[conic-gradient(from_0deg,#ff69b4,#00ffff,#9400d3,#ff69b4)] opacity-70 blur-[1px]">
          <div className="h-10 w-10 rounded-full bg-[#0b0220]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="y2k-pill mb-7"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#00ffff]" />
          Now boarding the waitlist
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl md:text-7xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="chrome-text">BUILD APPS</span>
          <br />
          <span className="holo-text">with zero code</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 max-w-2xl text-base text-white/80 sm:text-lg"
        >
          NOVA<span className="text-[#ff69b4]">*</span>BLOX is the chrome-plated
          no-code builder reborn from the 2000s. Drag, drop, and beam your idea
          live in minutes. Join the waitlist for early access ✦
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-9 w-full max-w-xl"
          id="waitlist"
        >
          <WaitlistForm />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/70"
        >
          <span className="flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-[#00ffff]" /> 12,480 builders in line
          </span>
          <span className="hidden h-3 w-px bg-white/25 sm:block" />
          <span>No credit card</span>
          <span className="hidden h-3 w-px bg-white/25 sm:block" />
          <span>Founder pricing for life</span>
        </motion.div>
      </div>
    </section>
  )
}

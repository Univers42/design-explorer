import { motion } from "motion/react"
import { VideoBg } from "./VideoBg"
import { PillButton } from "./PillButton"

const VIDEO_SRC = "/hero.mp4"

export function Hero() {
  return (
    <section id="top" className="scanlines relative min-h-screen overflow-hidden">
      {/* Fullscreen looping video + 50% black overlay (per spec) */}
      <VideoBg src={VIDEO_SRC} />
      <div className="absolute inset-0 bg-black/50" />
      {/* synthwave color wash + bottom fade into the page */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(255,113,206,0.28),transparent_55%),radial-gradient(80%_60%_at_80%_30%,rgba(1,205,254,0.18),transparent_60%)]" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-[#0a0014]" />

      {/* Retro sun rising behind the headline */}
      <div className="pointer-events-none absolute left-1/2 top-[34%] z-[1] hidden h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 sm:block">
        <div className="vapor-sun animate-pulse-glow h-full w-full opacity-70" />
      </div>

      {/* Perspective neon grid floor */}
      <div className="vapor-grid z-[2]" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1440px] flex-col items-center px-6 pb-[102px] pt-[200px] text-center md:px-[120px] md:pt-[280px]">
        <div className="flex flex-col items-center gap-[40px]">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-[20px] border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md"
          >
            <span className="h-1 w-1 rounded-full bg-white shadow-[0_0_8px_2px_rgba(1,205,254,0.9)]" />
            <span className="text-[13px] font-medium">
              <span className="text-white/60">Early access available from</span>
              <span className="text-white"> May 1, 2026</span>
            </span>
          </motion.div>

          {/* Heading — glitch + sunset/chrome treatment */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[700px] font-display text-[40px] font-semibold leading-[1.18] md:text-[64px]"
          >
            <span
              className="glitch text-chrome block"
              data-text="Web3 at the Speed"
            >
              Web3 at the Speed
            </span>
            <span className="text-sunset glow-pink block">of Experience</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[680px] text-[15px] font-normal leading-relaxed text-white/70"
          >
            Powering seamless experiences and real-time connections, EOS is the
            base for creators who move with purpose, leveraging resilience,
            speed, and scale to shape the future.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4 sm:flex-row"
          >
            <PillButton href="#waitlist" tone="light">
              Join Waitlist
            </PillButton>
            <a
              href="#features"
              className="font-mono text-[20px] text-[var(--color-vapor-cyan)] underline-offset-4 transition-colors hover:text-white hover:underline glow-cyan"
            >
              {">"} explore the network
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

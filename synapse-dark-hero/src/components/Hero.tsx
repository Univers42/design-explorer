import { motion } from "motion/react"
import { ArrowRight, Sparkles, GitBranch, Triangle, Layers } from "lucide-react"
import { HlsVideoBg } from "./HlsVideoBg"
import { HLS_SRC, integrations, marqueeLogos } from "@/data"

const ease = [0.22, 1, 0.36, 1] as const
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

const intIcons = [GitBranch, Triangle, Layers]

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
}

export function Hero() {
  return (
    <section
      id="top"
      className="vapor-scanlines relative flex min-h-[100svh] flex-col overflow-hidden bg-background"
    >
      {/* Floating HLS video behind text: 80vh tall, pushed up from bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[28vh] z-0 h-[80vh]">
        <HlsVideoBg src={HLS_SRC} className="absolute inset-0 h-full w-full" />
      </div>

      {/* atmosphere blobs */}
      <div className="vapor-blob left-[8%] top-[18%] h-64 w-64 bg-vapor-pink/50" />
      <div className="vapor-blob right-[10%] top-[30%] h-72 w-72 bg-vapor-cyan/40" style={{ animationDelay: "3s" }} />

      {/* top fade so nav reads */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-40 bg-gradient-to-b from-background to-transparent" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 pt-32 pb-10 text-center"
      >
        {/* Badges */}
        <motion.div variants={item} className="mb-8 flex flex-wrap items-center justify-center gap-2.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Integrated with
          </span>
          {integrations.map((name, i) => {
            const Icon = intIcons[i] ?? Sparkles
            return (
              <span
                key={name}
                className="vapor-glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs text-white"
              >
                <Icon className="size-3.5 text-vapor-cyan" />
                {name}
              </span>
            )
          })}
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="glitch vapor-chrome font-display text-[2.7rem] font-extrabold leading-[0.98] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.2rem]"
          data-text="Where Innovation Meets Execution"
        >
          Where Innovation
          <br />
          Meets Execution
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={item}
          className="mt-7 max-w-2xl text-balance text-base text-vapor-mint/0 sm:text-lg"
        >
          <span className="text-[#d8c8ff]">
            Test in parallel, deploy at the speed of light, and watch your
            ideas glow into production. Synapse is the retro-futuristic pipeline
            built for teams who refuse to wait for sunrise.
          </span>
        </motion.p>

        {/* Buttons */}
        <motion.div variants={item} className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <button
            onClick={() => scrollTo("#contact")}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-vapor-ink px-7 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-white hover:text-vapor-ink neon-ring"
          >
            Get Started for Free
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => scrollTo("#features")}
            className="vapor-glass inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-vapor-cyan hover:text-vapor-cyan"
          >
            Let's Get Connected
          </button>
        </motion.div>
      </motion.div>

      {/* Logo marquee at the bottom */}
      <motion.div
        variants={item}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full overflow-hidden border-t border-vapor-purple/20 bg-background/40 py-5 backdrop-blur-sm"
      >
        <div className="marquee-track gap-12 px-6">
          {[...marqueeLogos, ...marqueeLogos].map((logo, i) => (
            <span
              key={i}
              className="select-none whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.25em] text-white/40 grayscale"
            >
              {logo}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

import { motion } from "motion/react"
import { ArrowRight, MousePointer2 } from "lucide-react"
import { ScrubVideoBg } from "@/components/ScrubVideoBg"
import { useTypewriter } from "@/hooks/useTypewriter"

const VIDEO_SRC = "/hero.mp4"

const TYPED =
  "Glad you stopped in. Good taste tends to find us. Now, what are we building?"

export function Hero() {
  const { out, done } = useTypewriter(TYPED, 38, 600)

  return (
    <section
      id="top"
      className="relative flex min-h-dvh w-full flex-col justify-end overflow-hidden px-5 pb-14 pt-28 sm:px-8 md:justify-center md:px-10 md:pb-0"
    >
      <ScrubVideoBg src={VIDEO_SRC} />

      {/* Cinematic scrims for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#05010f] via-[#05010f]/45 to-[#05010f]/65" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#05010f]/85 via-[#05010f]/30 to-transparent" />

      <div className="relative z-10 max-w-xl">
        {/* Blurred intro label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="pointer-events-none mb-5 select-none font-mono text-foreground sm:mb-6"
          style={{
            fontSize: "clamp(15px, 3.5vw, 20px)",
            lineHeight: 1.3,
            fontWeight: 400,
            filter: "blur(3px)",
          }}
        >
          Hey there, meet A.R.I.A,
          <br />
          Mainframe&rsquo;s Adaptive Response Interface Agent
        </motion.div>

        {/* Typewriter headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-3xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-4xl md:text-5xl"
        >
          {out}
          <span
            className={
              done
                ? "ml-0.5 inline-block w-[0.55ch] animate-blink text-magenta"
                : "ml-0.5 inline-block w-[0.55ch] text-magenta"
            }
          >
            ▌
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-6 max-w-md text-base text-foreground/70"
        >
          We&rsquo;re Mainframe — a retro-futurist creative studio building
          brands, film and interfaces that look like the future remembered
          you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href="#work"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-magenta px-6 py-3 font-mono text-sm uppercase tracking-wider text-primary-foreground transition-all hover:glow-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            See the work
            <ArrowRight className="size-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-mono text-sm uppercase tracking-wider text-foreground transition-colors hover:border-cyan/50 hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Start a project
          </a>
        </motion.div>

        {/* Scrub hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-10 hidden items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-foreground/45 md:flex"
        >
          <MousePointer2 className="size-3.5" />
          Move your cursor to scrub the shot
        </motion.div>
      </div>
    </section>
  )
}

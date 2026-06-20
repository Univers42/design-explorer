import { ArrowUpRight, ChevronDown } from "lucide-react"
import { motion } from "motion/react"
import { Parallax } from "@/components/Parallax"

/**
 * HERO — the prologue of the story. Embodies Storytelling-Driven:
 * a chapter marker ("00 / PROLOGUE"), a held ignition glow that pulses
 * like an engine on the pad, a cinematic staggered entrance, the spec's
 * giant ROCKETS headline + right-aligned narration + "View Our Fleet"
 * CTA, and a scroll cue inviting the reader into the journey.
 */
export function Hero() {
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  const stagger = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: 0.1 },
    },
  }
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  }

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-6 pb-20 pt-28 md:px-8 md:pb-24"
    >
      {/* held ignition glow rising from the pad */}
      <Parallax speed={0.12} className="pointer-events-none absolute inset-0">
        <div className="ignition-glow absolute inset-x-0 bottom-[-12%] top-[28%]" />
      </Parallax>
      <div aria-hidden className="scanline pointer-events-none absolute inset-0 opacity-40" />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-7xl"
      >
        {/* chapter marker */}
        <motion.div
          variants={item}
          className="mb-8 flex items-center gap-4 font-body text-xs uppercase tracking-[0.4em] text-muted-foreground"
        >
          <span className="text-foreground">00</span>
          <span className="h-px w-12 div-line" />
          <span>Prologue · The Story of Reaching Up</span>
        </motion.div>

        {/* giant headline */}
        <motion.h1
          variants={item}
          className="font-display text-[4.5rem] font-black leading-[0.85] tracking-tighter text-foreground md:text-[10rem] lg:text-[12rem]"
        >
          ROCKETS
        </motion.h1>

        {/* right-aligned narration + CTA */}
        <div className="mt-6 flex justify-end">
          <div className="flex max-w-3xl flex-col items-end">
            <motion.p
              variants={item}
              className="text-right font-body text-base leading-relaxed text-foreground/90 md:text-lg"
            >
              Every launch is a story. From precise orbital insertions to
              deep-space trajectories, NOVA's launch systems deliver unmatched
              performance and dependability — backed by over five decades of
              proven spaceflight excellence. Scroll to follow the journey, from
              first ignition to the silence beyond the sky.
            </motion.p>

            <motion.a
              variants={item}
              href="#chapter-ignition"
              className="group mt-8 inline-flex cursor-pointer items-center bg-foreground py-1.5 pl-5 pr-1.5 font-body text-sm tracking-wide text-background transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              View Our Fleet
              <span className="ml-4 flex h-10 w-10 items-center justify-center bg-background text-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#chapter-ignition"
        aria-label="Begin chapter one"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-foreground md:flex"
      >
        <span className="font-body text-[10px] uppercase tracking-[0.3em]">
          Begin
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </motion.a>
    </section>
  )
}

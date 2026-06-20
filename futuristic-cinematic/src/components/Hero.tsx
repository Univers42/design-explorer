import { motion, useReducedMotion } from "motion/react"
import { ArrowDownRight, Play } from "lucide-react"
import { SplitReveal, Typewriter, Scramble } from "./Kinetic"
import { Marquee } from "./Marquee"
import { MARQUEE } from "@/data"

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section
      id="top"
      className="scanlines relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-10"
    >
      {/* animated cinematic background (CSS-gradient, no external video) */}
      <div aria-hidden className="absolute inset-0 z-0">
        <div className="aurora aurora-1" />
        <div className="aurora aurora-2" />
        <div className="aurora aurora-3" />
        <div className="absolute inset-0 grid-overlay opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(5,6,10,0.85)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
        {/* eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-cyan uppercase"
        >
          <span className="h-px w-10 bg-cyan" />
          <Scramble text="Cinematic Motion Engine" duration={1300} />
        </motion.div>

        {/* MEGA kinetic headline — the showpiece */}
        <h1 className="font-display font-bold tracking-tight uppercase">
          <span className="block text-[clamp(2.6rem,11vw,9rem)] leading-[0.92]">
            <SplitReveal as="span" text="TYPE THAT" />
          </span>
          <span className="block text-[clamp(2.6rem,11vw,9rem)] leading-[0.92] text-kinetic text-glow">
            <SplitReveal as="span" text="MOVES" stagger={0.06} delay={0.15} />
          </span>
          <span className="mt-1 block text-[clamp(2.6rem,11vw,9rem)] leading-[0.92]">
            <span className="text-outline-cyan">
              <SplitReveal as="span" text="THE FRAME" stagger={0.045} delay={0.3} />
            </span>
          </span>
        </h1>

        {/* typewriter sub-line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-8 max-w-2xl font-mono text-base text-muted-foreground md:text-lg"
        >
          AXENTRA renders{" "}
          <span className="font-bold text-foreground">
            <Typewriter
              words={[
                "kinetic titles.",
                "scene-grade color.",
                "frame-perfect motion.",
                "cinematic openers.",
              ]}
            />
          </span>
          <br className="hidden sm:block" />
          Direct the letters. Ship the cut.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault()
              document
                .querySelector("#pricing")
                ?.scrollIntoView({ behavior: "smooth" })
            }}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-cyan px-7 py-3.5 font-mono text-sm font-bold tracking-wide text-primary-foreground uppercase transition-all hover:shadow-[0_0_32px_-2px_rgba(0,229,255,0.8)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            Start rendering
            <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
          <a
            href="#reel"
            onClick={(e) => {
              e.preventDefault()
              document
                .querySelector("#reel")
                ?.scrollIntoView({ behavior: "smooth" })
            }}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 font-mono text-sm tracking-wide text-foreground uppercase transition-colors hover:border-cyan hover:text-cyan focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Play className="size-4 fill-current" />
            Watch the reel
          </a>
        </motion.div>
      </div>

      {/* kinetic marquee strip at the bottom of the hero */}
      <div className="relative z-10 mt-16 border-y border-white/10 py-4">
        <Marquee items={MARQUEE} />
      </div>

      {/* scroll cue */}
      {!reduce && (
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0], y: [0, 8, 0] }}
          transition={{ delay: 1.4, duration: 2.2, repeat: Infinity }}
          className="absolute bottom-3 left-1/2 z-10 hidden -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase md:block"
        >
          scroll
        </motion.div>
      )}
    </section>
  )
}

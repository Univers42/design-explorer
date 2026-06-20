import { motion } from "motion/react"
import { ArrowRight, Sparkles, Play } from "lucide-react"
import { HlsVideoBg } from "./HlsVideoBg"
import { SplitText } from "./Reveal"
import {
  Squiggle,
  Triangle,
  Circle,
  DottedCircle,
  Cross,
  Zigzag,
  HalfCircle,
} from "./Shapes"

const HLS_SRC =
  "https://stream.mux.com/s8pMcOvMQXc4GD6AX4e1o01xFogFxipmuKltNfSYza0200.m3u8"

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-20 pt-28 lg:px-8 lg:pt-36"
    >
      {/* big background blocks — asymmetric Memphis confetti */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-10 top-24 h-40 w-40 rotate-12 rounded-3xl bg-yellow mBorder opacity-90" />
        <div className="absolute right-10 top-40 h-24 w-24 rounded-full bg-teal mBorder animate-float" />
        <Triangle className="absolute left-1/2 top-16 -rotate-12 animate-wiggle" size={64} color="#9b5de5" />
        <Cross className="absolute right-1/3 top-28 animate-spin-slow" size={42} color="#ff7a45" />
        <Zigzag className="absolute bottom-10 left-6 opacity-90" size={120} color="#4d6cfa" />
        <DottedCircle className="absolute bottom-20 right-8 animate-spin-slow" size={80} />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ---- copy column ---- */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-pink px-4 py-1.5 text-sm font-extrabold text-ink mBorder-2 mShadow-sm"
          >
            <Sparkles className="h-4 w-4" strokeWidth={2.5} />
            New AI Automation Ally
          </motion.div>

          <h1 className="font-display text-[2.75rem] font-bold leading-[1.04] text-ink sm:text-6xl lg:text-7xl">
            <span className="block">
              <SplitText text="Unlock the Power of AI" />
            </span>
            <span className="block">
              <SplitText text="for Your" delayStart={0.45} />{" "}
              <span className="relative inline-block">
                <SplitText
                  text="Business."
                  delayStart={0.62}
                  wordClassName="italic text-pink"
                />
                <Squiggle
                  className="absolute -bottom-3 left-0 w-full"
                  color="#2ec4b6"
                  size={220}
                />
              </span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-xl text-lg font-semibold leading-relaxed text-muted-foreground"
          >
            Our cutting-edge AI platform automates, analyzes, and accelerates your
            workflows so you can focus on what really matters.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <a
              href="#contact"
              className="mPress inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-yellow px-6 py-3.5 text-base font-extrabold text-ink mBorder mShadow"
            >
              Book A Free Call
              <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
            </a>
            <a
              href="#how"
              className="mPress inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-background px-6 py-3.5 text-base font-extrabold text-ink mBorder mShadow"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-teal mBorder-2">
                <Play className="h-3.5 w-3.5 translate-x-px" strokeWidth={3} fill="currentColor" />
              </span>
              Learn now
            </a>
          </motion.div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 font-mono text-xs font-bold uppercase tracking-wide text-ink">
            <span className="flex items-center gap-1.5"><Circle size={14} color="#ff5d9e" /> 12k+ teams</span>
            <span className="flex items-center gap-1.5"><Circle size={14} color="#4d6cfa" /> 4.9/5 rating</span>
            <span className="flex items-center gap-1.5"><Circle size={14} color="#2ec4b6" /> 30-day trial</span>
          </div>
        </div>

        {/* ---- video showpiece column ---- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.3 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          {/* decorative stack behind the "TV" */}
          <div aria-hidden="true" className="absolute -inset-3 -z-10 rotate-3 rounded-[2rem] bg-purple mBorder" />
          <HalfCircle className="absolute -left-8 -top-7 z-20 -rotate-12" size={84} color="#ffd23f" />
          <Triangle className="absolute -right-6 bottom-10 z-20 rotate-12" size={56} color="#ff7a45" />

          <div className="relative overflow-hidden rounded-[1.75rem] bg-ink mBorder mShadow-lg">
            <div className="relative aspect-[4/5] w-full sm:aspect-[5/6]">
              <HlsVideoBg src={HLS_SRC} />
              {/* bottom fade + caption chip */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/90 to-transparent" />
              <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full bg-background px-3 py-1 text-xs font-extrabold text-ink mBorder-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-pink" />
                LIVE AUTOMATION
              </div>
              <div className="absolute bottom-4 left-4 right-4 z-10 rounded-xl bg-yellow px-4 py-3 text-ink mBorder-2">
                <p className="font-display text-sm font-bold leading-tight">
                  Watch agents triage 1,400 tickets — before your coffee cools.
                </p>
              </div>
            </div>
          </div>

          {/* floating stat tag */}
          <div className="absolute -bottom-6 -left-4 z-20 rotate-[-6deg] rounded-2xl bg-teal px-4 py-3 text-ink mBorder mShadow-sm">
            <p className="font-display text-2xl font-bold leading-none">-72%</p>
            <p className="font-mono text-[10px] font-bold uppercase">busywork</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

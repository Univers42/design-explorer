import { useRef } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "motion/react"
import { ArrowRight, Play, Sparkles } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { METRICS } from "@/data"

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  // scroll parallax for layered depth
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const yVideo = useTransform(scrollYProgress, [0, 1], ["0%", "22%"])
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  // mouse-driven parallax on the orb
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })

  const onMouse = (e: React.MouseEvent) => {
    if (reduce) return
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 36)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 36)
  }

  return (
    <section
      ref={ref}
      id="top"
      onMouseMove={onMouse}
      className="relative flex min-h-screen flex-col overflow-hidden"
    >
      {/* layer 1 — video / kinetic backdrop */}
      <motion.div style={reduce ? undefined : { y: yVideo }} className="absolute inset-0">
        <VideoBg src="/hero.mp4" />
      </motion.div>

      {/* layer 2 — animated grid + scrim */}
      <div className="fx-grid absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
      <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-background via-background/70 to-transparent" />

      {/* layer 3 — content */}
      <motion.div
        style={reduce ? undefined : { y: yContent, opacity: fade }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-28 pb-16 sm:px-6"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-medium text-muted">
              <Sparkles className="size-3.5 text-cyan" />
              Motion-native focus engine
              <span className="size-1.5 rounded-full bg-lime animate-pulse-ring" />
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-balance text-5xl font-extrabold leading-[0.95] sm:text-7xl lg:text-[5.6rem]"
          >
            Your attention,
            <br />
            <span className="text-kinetic">in motion.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            Focus AI reads your momentum in real time, silences the noise, and
            choreographs your deepest work — so flow stops being luck and starts
            being a system.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" })
              }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-volt px-6 py-3.5 font-semibold text-white transition-transform duration-300 hover:scale-[1.04] active:scale-95"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              Start focusing free
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#showcase"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector("#showcase")?.scrollIntoView({ behavior: "smooth" })
              }}
              className="group inline-flex items-center gap-2.5 rounded-xl glass px-5 py-3.5 font-medium transition-colors duration-300 hover:border-white/25"
            >
              <span className="grid size-7 place-items-center rounded-full bg-white/10 transition-transform duration-300 group-hover:scale-110">
                <Play className="size-3 translate-x-px fill-current" />
              </span>
              See it move
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* layer 4 — orbiting focus orb (mouse parallax) */}
      <motion.div
        style={reduce ? undefined : { x: sx, y: sy }}
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-1/2 z-10 hidden -translate-y-1/2 lg:block"
      >
        <div className="relative size-72 animate-float">
          <div className="absolute inset-0 rounded-full fx-sheen opacity-30 blur-2xl" />
          <div className="absolute inset-6 overflow-hidden rounded-full glass">
            <span className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-cyan/40 to-transparent animate-scan" />
          </div>
          <div className="absolute inset-0 rounded-full border border-white/10" />
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan animate-orbit"
              style={
                {
                  ["--r" as string]: `${120 + i * 18}px`,
                  ["--orbit-dur" as string]: `${10 + i * 5}s`,
                  background: ["var(--color-cyan)", "var(--color-magenta)", "var(--color-lime)"][i],
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      </motion.div>

      {/* metric marquee — bottom rail, always-in-motion */}
      <div className="relative z-10 border-t border-border/60 bg-background/40 backdrop-blur-sm">
        <div className="marquee-mask overflow-hidden py-4">
          <div className="marquee-track gap-12 px-6">
            {[...METRICS, ...METRICS].map((m, i) => (
              <div key={i} className="flex shrink-0 items-baseline gap-2">
                <span className="font-display text-xl font-bold text-foreground">{m.value}</span>
                <span className="text-sm text-muted">{m.label}</span>
                <span className="ml-6 size-1.5 rounded-full bg-volt/60" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

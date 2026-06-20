import { motion } from "motion/react"
import { Circle, Sparkles as SparkleIcon, ArrowRight, Check } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { Sparkles, Star } from "./Sparkles"
import { PHASES } from "@/data"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.13, delayChildren: 0.15 },
  },
}
const child = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-3 pt-20 pb-10 lg:px-4">
      <Sparkles />
      <div className="mx-auto grid min-h-[88vh] max-w-7xl items-stretch gap-4 lg:grid-cols-[52%_1fr]">
        {/* ---------- LEFT: video showpiece ---------- */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="scanlines relative flex h-[420px] flex-col items-center justify-end overflow-hidden rounded-[2rem] px-8 pb-12 shadow-2xl ring-1 ring-white/15 lg:h-auto lg:min-h-[78vh] lg:px-12 lg:pb-20"
        >
          {/* per spec: pure video, no overlay tint */}
          <VideoBg />

          {/* chrome corner sticker */}
          <div className="float-slow absolute right-5 top-5 z-10 grid size-16 place-items-center rounded-full chrome-rail">
            <SparkleIcon className="size-7 text-y2k-violet" />
          </div>

          <motion.div variants={child} className="z-10 w-full max-w-xs space-y-7 text-center">
            <motion.div variants={child} className="flex items-center justify-center gap-2">
              <Circle className="size-5 fill-white text-white drop-shadow" />
              <span className="font-display text-xl font-bold tracking-widest text-white drop-shadow">
                Aurora
              </span>
            </motion.div>

            <motion.div variants={child} className="space-y-3">
              <h2 className="whitespace-nowrap font-display text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] lg:text-4xl">
                Join Aurora
              </h2>
              <p className="px-2 text-sm leading-relaxed text-white/85 drop-shadow">
                Follow these 3 quick phases to activate your space.
              </p>
            </motion.div>

            <motion.div variants={child} className="space-y-2.5 text-left">
              {PHASES.map((p, i) => (
                <StepItem key={p.n} index={i} title={p.title} active={i === 0} />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ---------- RIGHT: headline showpiece ---------- */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative flex flex-col justify-center gap-7 px-2 py-10 lg:px-8"
        >
          <Star size={26} color="#00f0ff" top="2%" left="88%" delay={0.4} />
          <Star size={18} color="#ff4ecd" top="46%" left="-1%" delay={1.1} />

          <motion.div variants={child}>
            <span className="inline-flex items-center gap-2 rounded-full border border-y2k-cyan/40 bg-y2k-cyan/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-y2k-cyan glow-cyan">
              <span className="size-2 animate-pulse rounded-full bg-y2k-cyan" />
              boot sequence v2.0
            </span>
          </motion.div>

          <motion.h1
            variants={child}
            className="font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="text-chrome">Boot up</span>
            <br />
            <span className="text-iris">your space.</span>
          </motion.h1>

          <motion.p
            variants={child}
            className="max-w-md text-lg leading-relaxed text-y2k-lilac/90"
          >
            Aurora Onboard turns a blank account into a fully-wired studio in three
            glossy phases. Chrome-bright, future-fast, zero friction.
          </motion.p>

          <motion.div variants={child} className="flex flex-wrap items-center gap-4">
            <a
              href="#signup"
              className="btn-y2k group inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white transition-transform hover:scale-105 active:scale-95"
            >
              Create your space
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#features"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 font-mono text-sm uppercase tracking-wider text-white backdrop-blur transition-colors hover:border-y2k-cyan hover:text-y2k-cyan"
            >
              Tour the studio
            </a>
          </motion.div>

          <motion.div
            variants={child}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-y2k-lilac/70"
          >
            {["No card needed", "Live in 5 min", "Cancel anytime"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <Check className="size-4 text-y2k-mint" /> {t}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function StepItem({ title, index, active }: { title: string; index: number; active?: boolean }) {
  return (
    <div
      className={[
        "flex items-center gap-3 rounded-xl border px-3 py-2.5 backdrop-blur transition-colors",
        active
          ? "border-y2k-cyan/60 bg-white/15 shadow-[0_0_18px_rgba(0,240,255,0.35)]"
          : "border-white/15 bg-white/5",
      ].join(" ")}
    >
      <span
        className={[
          "grid size-7 shrink-0 place-items-center rounded-full font-display text-xs font-bold",
          active ? "btn-cyan text-y2k-ink" : "bg-white/15 text-white",
        ].join(" ")}
      >
        {index + 1}
      </span>
      <span className={active ? "text-sm font-semibold text-white" : "text-sm text-white/75"}>
        {title}
      </span>
    </div>
  )
}

import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"
import { ChevronRight, Check, Sparkles, Clock, Users } from "lucide-react"

const TASKS = [
  { label: "Map the onboarding flow", done: true },
  { label: "Record each setup step", done: true },
  { label: "Auto-generate the manual", done: false },
  { label: "Train the new hires", done: false },
]

function AnimatedTaskList() {
  const [checked, setChecked] = useState(2)

  useEffect(() => {
    const id = setInterval(() => {
      setChecked((c) => (c >= TASKS.length ? 2 : c + 1))
    }, 1600)
    return () => clearInterval(id)
  }, [])

  return (
    <ul className="space-y-2.5">
      {TASKS.map((t, i) => {
        const on = i < checked
        return (
          <li key={t.label} className="flex items-center gap-3 text-left">
            <span
              className={`grid size-5 shrink-0 place-items-center rounded-md border transition-all duration-300 ${
                on
                  ? "border-transparent bg-[color:var(--color-accent)] text-white"
                  : "border-[var(--color-line)] bg-white text-transparent"
              }`}
            >
              <Check className="size-3" strokeWidth={3} />
            </span>
            <span
              className={`text-[13px] transition-colors duration-300 ${
                on ? "text-[var(--color-ink-soft)] line-through" : "text-[var(--color-ink)]"
              }`}
            >
              {t.label}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

function HeroVideoTile() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    v.play?.().catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className="bento bento-hover col-span-2 row-span-2 flex min-h-[280px] flex-col justify-end p-0 md:min-h-[360px]">
      {/* animated gradient fallback — covered once the video fires 'playing' */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          playing ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "linear-gradient(130deg,#4f46e5 0%,#6366f1 35%,#0ea5e9 70%,#059669 100%)",
          backgroundSize: "200% 200%",
          animation: "floaty 8s ease-in-out infinite",
        }}
      />
      <video
        ref={ref}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        src="/hero.mp4"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020]/75 via-[#0b1020]/15 to-transparent" />
      <div className="relative z-10 p-6">
        <span className="step-tag rounded-full bg-white/15 px-2.5 py-1 text-white/90 backdrop-blur-sm">
          ● Live workflow
        </span>
        <p className="mt-3 max-w-xs text-[15px] font-semibold leading-snug text-white">
          Every step you take is captured, narrated and turned into a manual — automatically.
        </p>
      </div>
    </div>
  )
}

function StatTile({
  icon,
  value,
  label,
  tone,
}: {
  icon: React.ReactNode
  value: string
  label: string
  tone: string
}) {
  return (
    <div className="bento bento-hover flex flex-col justify-between p-5">
      <span
        className="grid size-9 place-items-center rounded-xl"
        style={{ background: tone }}
      >
        {icon}
      </span>
      <div className="mt-4">
        <div className="text-2xl font-extrabold tracking-tight text-[var(--color-ink)]">
          {value}
        </div>
        <div className="text-[12px] text-[var(--color-ink-soft)]">{label}</div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative px-4 pt-28 pb-10 sm:px-6 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        {/* Eyebrow + headline */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="step-tag inline-flex items-center gap-1.5 rounded-full border border-[var(--color-line)] bg-white px-3 py-1.5 text-[var(--color-ink-soft)] shadow-[var(--bento-shadow)]"
          >
            <Sparkles className="size-3 text-[color:var(--color-primary)]" />
            Minimal workflow SaaS
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mx-auto mt-5 max-w-3xl text-balance text-4xl font-extrabold leading-[1.07] tracking-tight text-[var(--color-ink)] sm:text-5xl md:text-[56px]"
          >
            Guide everyone on the team
            <br className="hidden sm:block" /> through your{" "}
            <span className="text-[color:var(--color-primary)]">tech manuals</span> — with a
            total ease of mind.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--color-ink-soft)]"
          >
            Script offers the cleanest path to register your workflow steps and optimize
            training on your setup systems — one beautiful, modular tile at a time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#cta"
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-2xl bg-[color:var(--color-primary)] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(79,70,229,0.8)] transition-all hover:-translate-y-0.5 hover:bg-[#443dd4]"
            >
              Start building free
              <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#workflow"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border border-[var(--color-line)] bg-white px-6 py-3 text-sm font-semibold text-[var(--color-ink)] shadow-[var(--bento-shadow)] transition-all hover:-translate-y-0.5"
            >
              See how it works
            </a>
          </motion.div>
        </div>

        {/* THE BENTO SHOWPIECE — varied spans, asymmetric tiles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid auto-rows-[136px] grid-cols-2 gap-[var(--bento-gap)] md:grid-cols-4 md:auto-rows-[150px]"
        >
          <HeroVideoTile />

          {/* Task list tile (tall) */}
          <div className="bento bento-hover col-span-2 row-span-2 flex flex-col p-5">
            <div className="flex items-center justify-between">
              <span className="step-tag text-[var(--color-ink-soft)]">step_02 · checklist</span>
              <span className="floaty grid size-8 place-items-center rounded-xl bg-[var(--color-accent-soft)]">
                <Check className="size-4 text-[color:var(--color-accent)]" strokeWidth={3} />
              </span>
            </div>
            <h3 className="mt-3 text-[15px] font-bold text-[var(--color-ink)]">
              Living checklists
            </h3>
            <p className="mb-4 mt-1 text-[12.5px] leading-relaxed text-[var(--color-ink-soft)]">
              Steps check themselves off as the work happens.
            </p>
            <div className="mt-auto rounded-2xl border border-[var(--color-line)] bg-[var(--color-page)] p-4">
              <AnimatedTaskList />
            </div>
          </div>

          <StatTile
            icon={<Clock className="size-4 text-white" />}
            value="9.4 hrs"
            label="saved / week"
            tone="var(--color-primary)"
          />
          <StatTile
            icon={<Users className="size-4 text-white" />}
            value="3.1k"
            label="teams onboarded"
            tone="var(--color-accent)"
          />

          {/* Wide accent strip */}
          <div className="bento bento-hover dot-grid col-span-2 flex items-center justify-between gap-3 p-5">
            <div>
              <div className="step-tag text-[var(--color-ink-soft)]">no_code</div>
              <p className="mt-1 text-[14px] font-bold text-[var(--color-ink)]">
                Drag, drop, document.
              </p>
            </div>
            <div className="flex -space-x-2">
              {["#4f46e5", "#059669", "#ea580c", "#0ea5e9"].map((c) => (
                <span
                  key={c}
                  className="grid size-9 place-items-center rounded-full border-2 border-white text-[11px] font-bold text-white shadow-sm"
                  style={{ background: c }}
                >
                  {""}
                </span>
              ))}
              <span className="grid size-9 place-items-center rounded-full border-2 border-white bg-white text-[11px] font-bold text-[var(--color-ink-soft)] shadow-sm">
                +
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

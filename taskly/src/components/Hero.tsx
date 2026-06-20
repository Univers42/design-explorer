import { motion } from "motion/react"
import {
  Star,
  ArrowRight,
  Check,
  Circle,
  Sparkles,
  CalendarClock,
  Users,
} from "lucide-react"
import { trustedBy } from "@/data"

const ease = [0.16, 1, 0.3, 1] as const

function ProgressRing() {
  // embossed progress ring — 72% complete
  const r = 46
  const c = 2 * Math.PI * r
  const pct = 0.72
  return (
    <div className="nm-inset relative grid size-[132px] place-items-center rounded-full">
      <svg width="120" height="120" viewBox="0 0 120 120" className="-rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#cdd6e1" strokeWidth="10" />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={{ duration: 1.4, ease, delay: 0.5 }}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8f88ff" />
            <stop offset="100%" stopColor="#5249e0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-[26px] font-extrabold tracking-tight text-ink">72%</span>
        <span className="text-[11px] font-semibold text-ink-faint">done</span>
      </div>
    </div>
  )
}

const boardTasks = [
  { label: "Design soft UI kit", done: true, who: "Mara" },
  { label: "Ship onboarding flow", done: true, who: "Theo" },
  { label: "Review sprint board", done: false, who: "You" },
]

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-4 pt-32 pb-16 sm:pt-36 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        {/* ---- Left: copy ---- */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="nm-raised-sm mx-auto inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 lg:mx-0"
          >
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3.5 fill-amber text-amber" strokeWidth={0} />
              ))}
            </span>
            <span className="text-[12.5px] font-semibold text-ink-soft">
              Rated 4.9/5 by 2,700+ teams
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.06 }}
            className="mt-6 text-[clamp(2.6rem,7vw,4.6rem)] font-extrabold leading-[1.02] text-ink"
          >
            Work smarter,
            <br />
            <span className="bg-gradient-to-br from-accent-soft to-accent-deep bg-clip-text text-transparent">
              achieve faster
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.12 }}
            className="mx-auto mt-5 max-w-xl text-[17px] font-medium leading-relaxed text-ink-soft lg:mx-0"
          >
            Effortlessly manage your projects, collaborate with your team and
            achieve your goals with Taskly — the calm, tactile task manager built
            on one soft surface.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.18 }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <a
              href="#signup"
              className="nm-accent group flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[18px] px-7 py-4 text-[15px] font-bold sm:w-auto"
            >
              Get started now
              <span className="grid size-7 place-items-center rounded-full bg-white/25">
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
            <a
              href="#workflow"
              className="nm-press flex w-full cursor-pointer items-center justify-center gap-2 rounded-[18px] px-7 py-4 text-[15px] font-bold text-ink sm:w-auto"
            >
              <Sparkles className="size-4 text-accent" />
              See how it works
            </a>
          </motion.div>

          {/* trusted-by */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="mt-12"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-faint">
              Trusted by top-tier product teams
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 lg:justify-start">
              {trustedBy.map((name) => (
                <span
                  key={name}
                  className="text-[15px] font-extrabold tracking-tight text-ink-faint/80"
                >
                  {name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ---- Right: soft-UI showpiece widget ---- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* floating accent discs */}
          <div className="nm-disc nm-float absolute -left-5 top-14 z-20 grid size-14 place-items-center rounded-2xl">
            <CalendarClock className="size-6 text-amber" />
          </div>
          <div className="nm-disc nm-float-slow absolute -right-4 bottom-24 z-20 grid size-14 place-items-center rounded-2xl">
            <Users className="size-6 text-mint" />
          </div>

          {/* main extruded panel */}
          <div className="nm-raised-lg relative rounded-[34px] p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] font-semibold text-ink-faint">Sprint 14 · Today</p>
                <h3 className="text-[18px] font-extrabold text-ink">Product launch</h3>
              </div>
              <ProgressRing />
            </div>

            <div className="mt-5 flex flex-col gap-3">
              {boardTasks.map((t, i) => (
                <motion.div
                  key={t.label}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease, delay: 0.5 + i * 0.12 }}
                  className="nm-press flex items-center gap-3 rounded-[18px] px-3.5 py-3"
                >
                  <span
                    className={
                      t.done
                        ? "nm-disc grid size-7 place-items-center rounded-full"
                        : "nm-inset-sm grid size-7 place-items-center rounded-full"
                    }
                  >
                    {t.done ? (
                      <Check className="size-4 text-accent" strokeWidth={3} />
                    ) : (
                      <Circle className="size-3.5 text-ink-faint" />
                    )}
                  </span>
                  <span
                    className={`flex-1 text-[14px] font-semibold ${
                      t.done ? "text-ink-faint line-through" : "text-ink"
                    }`}
                  >
                    {t.label}
                  </span>
                  <span className="nm-inset-sm rounded-full px-2.5 py-1 text-[11px] font-bold text-ink-soft">
                    {t.who}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* mini stat row */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="nm-inset rounded-[18px] px-4 py-3">
                <p className="text-[11px] font-semibold text-ink-faint">This week</p>
                <p className="text-[20px] font-extrabold text-ink">+24 done</p>
              </div>
              <div className="nm-inset rounded-[18px] px-4 py-3">
                <p className="text-[11px] font-semibold text-ink-faint">On time</p>
                <p className="text-[20px] font-extrabold text-mint">96%</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

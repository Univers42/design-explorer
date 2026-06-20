import { motion } from "motion/react"
import { ArrowRight, Check, Star, TrendingUp, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

const ease = [0.16, 1, 0.3, 1] as const

const trustBadges = [
  "No long contracts",
  "48h first delivery",
  "30-day lift guarantee",
]

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      {/* ambient accent glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] -z-0 size-[460px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(183,244,58,0.5), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] -z-0 size-[420px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(12,42,31,0.18), transparent 70%)" }}
      />

      <div className="shell relative z-10 grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ---- left: copy + CTA ---- */}
        <div>
          {/* urgency strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--urgency)]/25 bg-[var(--urgency)]/8 px-4 py-1.5 text-xs font-semibold text-[var(--urgency)]"
          >
            <span className="live-dot size-2 rounded-full bg-[var(--urgency)]" />
            Limited: 3 sprint slots left this month
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease }}
            className="font-display text-[2.65rem] leading-[1.04] font-semibold tracking-tight text-foreground sm:text-6xl"
          >
            What package fits{" "}
            <em className="not-italic">
              <span className="relative font-display italic text-muted-foreground">
                you
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="12"
                  viewBox="0 0 200 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M2 8C40 3 160 3 198 7"
                    stroke="var(--accent)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </em>
            ?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground"
          >
            Two simple plans. One job: turn more of your visitors into customers.
            Pick a package and get conversion-focused design that ships in 48 hours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              variant="cta"
              size="lg"
              className="pulse-cta group w-full sm:w-auto"
              onClick={() => go("#pricing")}
            >
              See the two plans
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => go("#proof")}
            >
              See the proof
            </Button>
          </motion.div>

          {/* trust badges */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4, ease }}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {trustBadges.map((b) => (
              <li
                key={b}
                className="flex items-center gap-1.5 text-sm font-medium text-foreground/80"
              >
                <Check className="size-4 text-[var(--success)]" />
                {b}
              </li>
            ))}
          </motion.ul>

          {/* social proof row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="mt-8 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {["#0c2a1f", "#1faa59", "#b7f43a", "#5d6b62"].map((c, i) => (
                <span
                  key={i}
                  className="grid size-9 place-items-center rounded-full border-2 border-background text-[0.7rem] font-bold text-background"
                  style={{ background: c }}
                >
                  {["MO", "DR", "PN", "+"][i]}
                </span>
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-0.5 text-[var(--urgency)]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
                <span className="ml-1 font-bold text-foreground">4.9</span>
              </div>
              <p className="text-muted-foreground">from 2,300+ teams shipped</p>
            </div>
          </motion.div>
        </div>

        {/* ---- right: live conversion gauge card ---- */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: 1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[28px] border-2 border-foreground/10 bg-card p-6 shadow-[0_30px_80px_-30px_rgba(12,42,31,0.4)] sm:p-8">
            <div className="flex items-center justify-between">
              <span className="eyebrow text-muted-foreground">Live conversion</span>
              <span className="flex items-center gap-1.5 rounded-full bg-[var(--success)]/12 px-2.5 py-1 text-xs font-bold text-[var(--success)]">
                <span className="live-dot size-1.5 rounded-full bg-[var(--success)]" />
                tracking
              </span>
            </div>

            <div className="mt-5 flex items-end gap-2">
              <span className="font-price text-7xl leading-none text-foreground">38%</span>
              <span className="mb-2 flex items-center gap-1 text-sm font-bold text-[var(--success)]">
                <TrendingUp className="size-4" /> avg lift
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Median uplift in signups across Tilt redesigns.
            </p>

            {/* bar chart */}
            <div className="mt-7 flex h-32 items-end gap-2.5">
              {[34, 46, 41, 58, 52, 71, 88].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.7, delay: 0.5 + i * 0.07, ease }}
                  className="flex-1 rounded-t-md"
                  style={{
                    background:
                      i === 6
                        ? "var(--accent)"
                        : "color-mix(in srgb, var(--primary) 18%, transparent)",
                  }}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[0.65rem] font-medium text-muted-foreground">
              <span>Before</span>
              <span className="text-[var(--accent-foreground)]">After Tilt</span>
            </div>

            {/* floating CTA pill */}
            <div className="mt-6 flex items-center justify-between rounded-2xl bg-primary p-4 text-primary-foreground">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-[var(--accent)] text-[var(--accent-foreground)]">
                  <Zap className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Ship in 48 hours</p>
                  <p className="text-xs text-primary-foreground/70">From kickoff to first screen</p>
                </div>
              </div>
            </div>
          </div>

          {/* floating proof chip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9, ease }}
            className="absolute -left-4 -top-4 hidden rotate-[-4deg] items-center gap-2 rounded-2xl border-2 border-foreground/10 bg-card px-4 py-2.5 shadow-xl sm:flex"
          >
            <span className="grid size-8 place-items-center rounded-full bg-[var(--success)]/15 text-[var(--success)]">
              <Check className="size-4" />
            </span>
            <span className="text-sm font-bold text-foreground">+41% signups, Lumen</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

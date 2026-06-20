import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { AuroraField } from "./AuroraField"
import { RollButton } from "./Nav"
import { stats } from "@/data"

function Starburst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor" aria-hidden>
      <path d="M50 2c3 22 24 43 46 48-22 5-43 26-46 48-3-22-24-43-46-48 22-5 43-26 46-48Z" />
    </svg>
  )
}

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-night-950"
    >
      <AuroraField />
      {/* readability veil at the bottom where copy sits */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-night-950/30 via-transparent to-night-950/85" />

      <div className="flex-1" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-14 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="glass-soft mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] tracking-wide text-ink-dim sm:mb-8"
        >
          <span className="size-1.5 animate-pulse rounded-full bg-aurora-cyan" />
          Axion Studio — a modern design agency
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05, ease }}
          className="glow-text max-w-[18ch] font-medium leading-[1.05] tracking-[-0.03em] text-ink"
          style={{ fontSize: "clamp(2.25rem, 6.4vw, 5rem)" }}
        >
          We craft digital experiences
          <span className="sm:hidden"> </span>
          <br className="hidden sm:block" />
          for brands ready to
          <span className="text-aurora"> dominate</span>
          <span className="sm:hidden"> </span>
          <br className="hidden sm:block" />
          their category online.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease }}
          className="mt-8 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:gap-5"
        >
          <RollButton
            onClick={() => scrollTo("#connect")}
            className="aurora-cta w-fit px-6 py-2.5 pr-[6px] text-sm text-white"
            arrowClass="size-8 bg-white/95 text-night-900"
          >
            Start a project
          </RollButton>

          <button
            onClick={() => scrollTo("#projects")}
            className="glass group flex w-fit cursor-pointer items-center gap-3 rounded-[10px] px-4 py-2.5 text-left"
          >
            <Starburst className="size-6 text-aurora-magenta" />
            <span className="text-sm font-medium text-ink">Certified Partner</span>
            <span className="rounded bg-night-800 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-dim ring-1 ring-white/10">
              Featured
            </span>
            <ArrowUpRight className="size-4 text-ink-faint transition-transform duration-500 group-hover:-rotate-45 group-hover:text-ink" />
          </button>
        </motion.div>

        {/* live stat ribbon */}
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease }}
          className="mt-12 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl glass-soft sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="px-5 py-4">
              <dt className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {s.value}
              </dt>
              <dd className="mt-0.5 text-[12px] uppercase tracking-wider text-ink-faint">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}

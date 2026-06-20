import { motion } from "motion/react"
import { Zap, LockKeyhole, Fingerprint, ShieldCheck, ArrowRight } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { STATS } from "@/data"
import { cn } from "@/lib/utils"

const accentText: Record<string, string> = {
  green: "text-neon-green glow-green",
  cyan: "text-neon-cyan glow-cyan",
  violet: "text-neon-violet glow-violet",
  gold: "text-neon-gold",
}

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <VideoBg />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1280px] flex-col px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
        {/* status pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mb-8 inline-flex w-fit items-center gap-2.5 rounded-full border border-oled-line bg-oled-800/70 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-neon-green pulse" />
          </span>
          <span className="mono text-[11px] uppercase tracking-[0.18em] text-ink-mute">
            Zero-knowledge · OLED-native
          </span>
        </motion.div>

        <div className="max-w-[680px]">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
            className="text-[clamp(2.1rem,6.5vw,4.25rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-ink"
          >
            <Zap className="mr-2 inline-block h-[0.78em] w-[0.78em] -translate-y-1 text-neon-gold" />
            Lock down your passwords with{" "}
            <span className="relative">
              <span className="text-neon-green glow-green">ironclad</span>
              <LockKeyhole className="mx-1 inline-block h-[0.7em] w-[0.7em] -translate-y-0.5 text-neon-green" />
            </span>
            security
            <Fingerprint className="ml-2 inline-block h-[0.72em] w-[0.72em] -translate-y-1 text-neon-cyan" />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
            className="mt-6 max-w-[560px] text-[clamp(0.95rem,2.5vw,1.15rem)] leading-relaxed text-ink-mute"
          >
            Zero stress, total control. VaultShield keeps you covered with
            unbreakable, true-black storage, one-tap biometric access, and
            pro-grade tools for your non-stop world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#install"
              className="group inline-flex items-center gap-2 rounded-full bg-neon-green px-7 py-4 text-[15px] font-semibold text-black transition-transform hover:scale-[1.03] halo-green"
            >
              Start For Free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#vault"
              className="inline-flex items-center gap-2 rounded-full border border-oled-line bg-oled-800/60 px-7 py-4 text-[15px] font-semibold text-ink-soft backdrop-blur-md transition-colors hover:border-neon-cyan hover:text-neon-cyan"
            >
              <ShieldCheck className="h-4 w-4" />
              See the vault
            </a>
          </motion.div>
        </div>

        {/* stat strip pinned to bottom of hero */}
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.4 }}
          className="mt-auto grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-oled-line bg-oled-line/60 sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-oled-900/80 p-5 backdrop-blur-md">
              <dt
                className={cn(
                  "mono text-2xl font-bold sm:text-3xl",
                  accentText[s.accent]
                )}
              >
                {s.value}
              </dt>
              <dd className="mt-1 text-xs uppercase tracking-wider text-ink-faint">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}

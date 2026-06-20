import { motion } from "motion/react"
import { BoomerangVideoBg } from "./BoomerangVideoBg"
import { Shield, Lock, Check, Star, ArrowRight } from "./Icons"
import { trustedBy } from "@/data"

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero() {
  return (
    <section id="top" className="auth-bg relative overflow-hidden pt-32 pb-20 md:pt-40">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left: authority copy */}
          <div>
            <motion.div {...fade(0)} className="mb-5 flex flex-wrap items-center gap-3">
              <span className="trust-badge">
                <Shield className="text-[var(--color-verify)]" width={18} height={18} />
                SOC 2 Type II
              </span>
              <span className="trust-badge">
                <Lock className="text-[var(--color-brand)]" width={18} height={18} />
                GDPR-compliant
              </span>
              <span className="trust-badge">
                <span className="flex text-[var(--color-gold-bright)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} />
                  ))}
                </span>
                4.9 on G2
              </span>
            </motion.div>

            <motion.p {...fade(0.05)} className="eyebrow mb-4">
              Forma AI — Pricing
            </motion.p>

            <motion.h1
              {...fade(0.1)}
              className="text-[clamp(2.6rem,6vw,4.6rem)] font-600 leading-[1.02]"
            >
              Pricing built on{" "}
              <span className="italic text-[var(--color-brand)]">trust</span>,
              <br className="hidden sm:block" /> backed by a guarantee.
            </motion.h1>

            <motion.p
              {...fade(0.18)}
              className="mt-6 max-w-xl text-[1.1rem] leading-relaxed text-[var(--color-muted)]"
            >
              The enterprise-grade design platform trusted by{" "}
              <strong className="font-600 text-[var(--color-navy)]">12,400+ teams</strong>{" "}
              in finance, healthcare and legal. Transparent plans, a real
              99.99% uptime SLA, and 30 days to change your mind.
            </motion.p>

            <motion.div {...fade(0.26)} className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#pricing" className="btn-primary">
                Compare plans <ArrowRight width={18} height={18} />
              </a>
              <a href="#contact" className="btn-ghost">
                Book a security review
              </a>
            </motion.div>

            <motion.div {...fade(0.34)} className="mt-7 flex items-center gap-2.5 text-[0.9rem] text-[var(--color-muted)]">
              <span className="check-chip">
                <Check width={14} height={14} />
              </span>
              No credit card to start. 30-day money-back guarantee.
            </motion.div>
          </div>

          {/* Right: framed boomerang command panel + guarantee seal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="hero-frame aspect-[4/3.4] w-full">
              <BoomerangVideoBg />
              {/* overlay HUD: live status + audited metric */}
              <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-5">
                <div className="flex items-center gap-2 self-start rounded-full bg-[rgba(255,255,255,0.92)] px-3 py-1.5 shadow-[var(--shadow-1)]">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-verify)] opacity-60" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--color-verify)]" />
                  </span>
                  <span className="font-[var(--font-sans)] text-[0.72rem] font-600 text-[var(--color-navy)]">
                    All systems operational
                  </span>
                </div>

                <div className="self-end rounded-xl bg-[rgba(255,255,255,0.94)] px-4 py-3 text-right shadow-[var(--shadow-2)] backdrop-blur">
                  <div className="metric-num text-[1.9rem]">99.99%</div>
                  <div className="font-[var(--font-sans)] text-[0.7rem] font-500 uppercase tracking-[0.14em] text-[var(--color-muted)]">
                    Uptime · last 12 months
                  </div>
                </div>
              </div>
            </div>

            {/* Guarantee seal */}
            <div className="absolute -bottom-6 -left-6 hidden h-28 w-28 rotate-[-8deg] place-items-center rounded-full text-center sm:grid seal">
              <div>
                <div className="font-[var(--font-display)] text-[1.55rem] font-700 leading-none text-[var(--color-gold)]">
                  30
                </div>
                <div className="font-[var(--font-sans)] text-[0.58rem] font-700 uppercase leading-tight tracking-[0.12em] text-[var(--color-navy)]">
                  day money
                  <br />
                  back
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trusted-by logo strip */}
        <div className="mt-16 border-t border-[var(--color-line)] pt-8">
          <p className="mb-5 text-center font-[var(--font-sans)] text-[0.74rem] font-600 uppercase tracking-[0.2em] text-[var(--color-muted)]">
            Trusted by security-conscious teams
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {trustedBy.map((name) => (
              <span
                key={name}
                className="logo-mono font-[var(--font-display)] text-xl font-600 tracking-tight text-[var(--color-navy)]"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

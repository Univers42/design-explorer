import { motion } from "motion/react"
import {
  Sparkles,
  ArrowRight,
  Star,
  ShieldCheck,
  Clock,
  Check,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroVideoBg } from "@/components/HeroVideoBg"
import { HERO_VIDEO_SRC } from "@/data"

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay: d, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero({ onCta }: { onCta: () => void }) {
  return (
    <section
      id="top"
      className="relative isolate min-h-screen overflow-hidden bg-hero-ink text-hero-fg"
    >
      <HeroVideoBg src={HERO_VIDEO_SRC} />
      {/* readability scrim — keeps the single CTA the brightest thing on screen */}
      <div className="absolute inset-0 bg-gradient-to-b from-hero-ink/70 via-hero-ink/55 to-hero-ink/90" />
      <div className="pointer-events-none absolute inset-0 grid-fade opacity-60" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pb-16 pt-28 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left: value prop + single CTA */}
          <div className="max-w-2xl">
            <motion.div
              {...fade(0)}
              className="inline-flex items-center gap-2 rounded-full border border-urgency/40 bg-urgency/10 px-3 py-1.5 text-xs font-semibold text-urgency"
            >
              <Clock className="size-3.5" />
              Limited: launch pricing ends in 6 days
            </motion.div>

            <motion.h1
              {...fade(0.08)}
              className="mt-5 text-balance text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
            >
              Ship 10× faster
              <br />
              with your{" "}
              <span className="bg-gradient-to-r from-accent via-orange-400 to-amber-300 bg-clip-text text-transparent">
                AI power tool
              </span>
            </motion.h1>

            <motion.p
              {...fade(0.16)}
              className="mt-5 max-w-xl text-lg leading-8 text-hero-fg/75"
            >
              Power AI automates research, conversion copy, and production code in
              one workspace — so your team ships the work that moves revenue, not
              the busywork.
            </motion.p>

            {/* Single, dominant primary CTA */}
            <motion.div
              {...fade(0.24)}
              className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
            >
              <Button size="xl" variant="cta" className="cta-glow" onClick={onCta}>
                Start free — no card
                <ArrowRight className="size-5" />
              </Button>
              <button
                onClick={() =>
                  document.querySelector("#how")?.scrollIntoView({ behavior: "smooth" })
                }
                className="cursor-pointer rounded-lg px-4 py-3 text-sm font-semibold text-hero-fg/80 underline-offset-4 transition hover:text-hero-fg hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/40"
              >
                See how it works
              </button>
            </motion.div>

            {/* Trust / risk-reversal row */}
            <motion.ul
              {...fade(0.32)}
              className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-hero-fg/70"
            >
              {["Free forever plan", "Cancel anytime", "SOC 2 secure"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 text-success" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </motion.ul>

            {/* Social proof above the fold */}
            <motion.div
              {...fade(0.4)}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2.5">
                  {["#f97316", "#2563eb", "#7c3aed", "#16a34a", "#eab308"].map(
                    (c, i) => (
                      <span
                        key={i}
                        className="size-8 rounded-full border-2 border-hero-ink"
                        style={{ background: c }}
                      />
                    )
                  )}
                </div>
                <span className="text-sm text-hero-fg/75">
                  <span className="font-bold text-hero-fg">28,000+</span> teams onboard
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="size-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-hero-fg">4.9</span>
                <span className="text-sm text-hero-fg/60">/ 5 on G2</span>
              </div>
            </motion.div>
          </div>

          {/* Right: lead-capture card (form above the fold) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-1 rounded-[1.6rem] bg-gradient-to-br from-accent/40 via-primary/30 to-transparent blur-xl" />
            <div className="relative rounded-3xl border border-white/15 bg-white/[0.04] p-1.5 backdrop-blur-2xl">
              <div className="rounded-[1.35rem] bg-card p-6 text-foreground sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-accent">
                    <Sparkles className="size-3.5" />
                    Start in 60 sec
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
                    <span className="size-1.5 rounded-full bg-success animate-pulse-ring" />
                    214 joined today
                  </span>
                </div>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight">
                  Create your free workspace
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  No credit card. 200 AI actions every month, free forever.
                </p>
                <LeadForm onCta={onCta} />
                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="size-3.5 text-success" />
                  256-bit encryption · GDPR &amp; SOC 2 compliant
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* Compact above-the-fold lead form with validation + success */
import { useState } from "react"
import { Input } from "@/components/ui/input"

function LeadForm({ onCta }: { onCta: () => void }) {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [done, setDone] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid work email to continue.")
      return
    }
    setError("")
    setDone(true)
  }

  if (done) {
    return (
      <div className="mt-5 animate-rise rounded-xl border border-success/30 bg-success/8 p-5 text-center">
        <div className="mx-auto grid size-11 place-items-center rounded-full bg-success text-white">
          <Check className="size-6" strokeWidth={3} />
        </div>
        <p className="mt-3 font-semibold">Workspace reserved!</p>
        <p className="mt-1 text-sm text-muted-foreground">
          We sent a magic link to <span className="font-medium text-foreground">{email}</span>.
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={() => {
            setDone(false)
            setEmail("")
          }}
        >
          Use a different email
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="mt-5 space-y-3">
      <div>
        <label htmlFor="hero-email" className="sr-only">
          Work email
        </label>
        <Input
          id="hero-email"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (error) setError("")
          }}
          aria-invalid={!!error}
          aria-describedby={error ? "hero-email-err" : undefined}
        />
        {error && (
          <p id="hero-email-err" className="mt-1.5 text-sm font-medium text-destructive">
            {error}
          </p>
        )}
      </div>
      <Button type="submit" variant="cta" size="lg" className="w-full" onClick={() => onCta()}>
        Get my free workspace
        <ArrowRight className="size-4" />
      </Button>
    </form>
  )
}

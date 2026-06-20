import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ShieldCheck, CheckCircle2, Apple, Monitor, Smartphone } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const PLATFORMS = [
  { icon: Apple, label: "macOS / iOS" },
  { icon: Monitor, label: "Windows" },
  { icon: Smartphone, label: "Android" },
]

export function Contact() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!ok) {
      setError("Enter a valid email so we can send your download link.")
      return
    }
    setError(null)
    setSent(true)
  }

  return (
    <section id="install" className="relative overflow-hidden bg-black py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(43,255,136,0.10),transparent_70%)]" />
      <div className="relative mx-auto max-w-2xl px-5 sm:px-8">
        <div className="surface-elevated edge-top relative overflow-hidden rounded-[26px] p-8 shadow-oled sm:p-10">
          <FadeUp>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-6 w-6 text-neon-green glow-green" />
              <span className="mono text-xs uppercase tracking-[0.2em] text-ink-mute">
                Install VaultShield
              </span>
            </div>
            <h2 className="mt-4 text-[clamp(1.6rem,4vw,2.5rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-ink">
              Go passwordless tonight.
            </h2>
            <p className="mt-3 text-ink-mute">
              Drop your email and we'll send a download link for every device. No
              card, no catch — free forever for solo use.
            </p>
          </FadeUp>

          <FadeUp delay={0.1}>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 flex items-center gap-4 rounded-2xl border border-neon-green/40 bg-neon-green/10 p-6"
                >
                  <CheckCircle2 className="h-8 w-8 shrink-0 text-neon-green" />
                  <div>
                    <p className="font-semibold text-ink">
                      Check your inbox, agent.
                    </p>
                    <p className="text-sm text-ink-mute">
                      A secure download link is on its way to{" "}
                      <span className="mono text-neon-green">{email}</span>.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8"
                >
                  <Label htmlFor="email" className="text-ink-soft">
                    Email address
                  </Label>
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@domain.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (error) setError(null)
                      }}
                      aria-invalid={!!error}
                      aria-describedby={error ? "email-error" : undefined}
                      className={cn(
                        "h-12 flex-1 rounded-xl border-oled-line bg-oled-800 px-4 text-ink placeholder:text-ink-faint focus-visible:border-neon-green focus-visible:ring-neon-green/30",
                        error && "border-neon-gold focus-visible:border-neon-gold"
                      )}
                    />
                    <button
                      type="submit"
                      className="inline-flex h-12 items-center justify-center rounded-xl bg-neon-green px-6 text-sm font-semibold text-black transition-transform hover:scale-[1.02] halo-green"
                    >
                      Get the link
                    </button>
                  </div>
                  {error && (
                    <p
                      id="email-error"
                      className="mt-2 text-sm text-neon-gold"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-oled-line pt-6">
              {PLATFORMS.map((p) => (
                <span
                  key={p.label}
                  className="flex items-center gap-2 text-sm text-ink-mute"
                >
                  <p.icon className="h-4 w-4 text-ink-soft" />
                  {p.label}
                </span>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

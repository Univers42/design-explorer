import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, CheckCircle2, Mail } from "lucide-react"
import { AuroraMesh } from "./AuroraMesh"
import { FadeUp } from "./FadeUp"

export function CtaForm() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const value = email.trim()
    if (!value) {
      setError("Enter your email to get today's brief.")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("That doesn't look like a valid email.")
      return
    }
    setError(null)
    setDone(true)
  }

  return (
    <section id="cta" className="relative overflow-hidden px-5 py-24 sm:py-32">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 p-1.5">
        <AuroraMesh className="opacity-90" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-ink/45" />

        <div className="relative z-10 rounded-[1.7rem] px-6 py-14 text-center sm:px-12">
          <FadeUp>
            <h2 className="mx-auto max-w-2xl text-3xl font-700 leading-tight sm:text-5xl">
              Get tomorrow&#8217;s brief, <span className="aurora-text">free</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-fg-muted">
              Join 80,000+ readers who start each day already ahead. One email,
              every morning. Unsubscribe in a click.
            </p>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="mx-auto mt-9 max-w-md">
              <AnimatePresence mode="wait">
                {done ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="aurora-ring flex items-center justify-center gap-3 rounded-full aurora-glass px-6 py-4 text-sm font-600 text-fg"
                  >
                    <CheckCircle2 className="size-5 text-aurora-lime" />
                    You&#8217;re in. Your first brief lands tomorrow at 6am.
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={onSubmit}
                    noValidate
                    className="flex flex-col gap-3 sm:flex-row"
                  >
                    <div className="relative flex-1">
                      <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-fg-dim-2" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (error) setError(null)
                        }}
                        placeholder="you@company.com"
                        aria-label="Email address"
                        aria-invalid={!!error}
                        className="h-12 w-full rounded-full border border-white/12 bg-white/5 pl-11 pr-4 text-sm text-fg outline-none backdrop-blur transition-colors placeholder:text-fg-dim-2 focus:border-aurora-cyan/60 focus:bg-white/8"
                      />
                    </div>
                    <button
                      type="submit"
                      className="shimmer group inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full aurora-fill px-7 text-sm font-600 text-ink shadow-[0_12px_40px_-10px_rgba(79,123,255,0.9)] transition-transform hover:scale-[1.03]"
                    >
                      Get the brief
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

              {error && (
                <p className="mt-3 text-sm text-aurora-pink-2" role="alert">
                  {error}
                </p>
              )}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

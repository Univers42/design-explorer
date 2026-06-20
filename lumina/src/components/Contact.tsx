import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { Input } from "./ui/input"
import { Label } from "./ui/label"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Please tell us your name."
    if (!values.email.trim()) e.email = "An email is required."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email doesn't look right."
    if (!values.message.trim()) e.message = "Add a short message."
    return e
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
      setValues({ name: "", email: "", message: "" })
    }
  }

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto w-full max-w-5xl scroll-mt-28 px-4 py-20 md:py-28"
    >
      <FadeUp>
        <div className="glass glass-sheen overflow-hidden rounded-[2rem] p-3">
          <div className="liquid-glass liquid-glass-xl grid gap-8 rounded-[1.6rem] p-7 md:grid-cols-2 md:p-12">
            <div>
              <span className="glass inline-block rounded-full px-4 py-1.5 text-xs font-medium text-white/70">
                Get started
              </span>
              <h2 className="mt-5 text-balance text-3xl font-medium tracking-tight text-white md:text-4xl">
                See the world{" "}
                <span className="gradient-text">through Lumina</span>
              </h2>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-white/65">
                Tell us a little about your team and we'll set up a private
                workspace — usually within one business day. No credit card
                required.
              </p>
              <ul className="mt-7 space-y-3 text-sm text-white/70">
                {["14-day Studio trial", "White-glove onboarding", "Cancel anytime"].map(
                  (li) => (
                    <li key={li} className="flex items-center gap-3">
                      <CheckCircle2 className="size-4 text-[var(--color-aqua)]" />
                      {li}
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="glass glass-sheen rounded-3xl p-6">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex h-full flex-col items-center justify-center py-10 text-center"
                  >
                    <div className="grid size-16 place-items-center rounded-full glass-strong text-[var(--color-aqua)]">
                      <CheckCircle2 className="size-8" />
                    </div>
                    <h3 className="mt-5 text-xl font-medium text-white">
                      You're on the list
                    </h3>
                    <p className="mt-2 max-w-xs text-sm text-white/65">
                      Thanks for reaching out. We'll be in touch shortly to spin
                      up your Lumina workspace.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="glass mt-6 cursor-pointer rounded-2xl px-5 py-2.5 text-sm text-white/85 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                    >
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={onSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="space-y-1.5">
                      <Label htmlFor="name" className="text-white/80">
                        Name
                      </Label>
                      <Input
                        id="name"
                        value={values.name}
                        onChange={(e) =>
                          setValues((v) => ({ ...v, name: e.target.value }))
                        }
                        placeholder="Ada Lovelace"
                        aria-invalid={!!errors.name}
                        className="h-11 rounded-xl border-white/20 bg-white/5 text-white placeholder:text-white/35 focus-visible:ring-white/40"
                      />
                      {errors.name && (
                        <p className="text-xs text-[var(--color-magenta)]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="email" className="text-white/80">
                        Work email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={values.email}
                        onChange={(e) =>
                          setValues((v) => ({ ...v, email: e.target.value }))
                        }
                        placeholder="ada@team.com"
                        aria-invalid={!!errors.email}
                        className="h-11 rounded-xl border-white/20 bg-white/5 text-white placeholder:text-white/35 focus-visible:ring-white/40"
                      />
                      {errors.email && (
                        <p className="text-xs text-[var(--color-magenta)]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="message" className="text-white/80">
                        What are you tracking?
                      </Label>
                      <textarea
                        id="message"
                        rows={3}
                        value={values.message}
                        onChange={(e) =>
                          setValues((v) => ({ ...v, message: e.target.value }))
                        }
                        placeholder="Global markets, climate signals, deep-space telemetry…"
                        aria-invalid={!!errors.message}
                        className="w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2.5 text-sm text-white outline-none transition-[box-shadow] placeholder:text-white/35 focus-visible:ring-2 focus-visible:ring-white/40"
                      />
                      {errors.message && (
                        <p className="text-xs text-[var(--color-magenta)]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-medium text-[#0a0f24] transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                    >
                      Request access
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </FadeUp>
    </section>
  )
}

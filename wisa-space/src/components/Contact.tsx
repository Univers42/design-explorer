import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { CheckCircle2, Send } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; org?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", org: "", note: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name"
    if (!values.email.trim()) e.email = "We need an email to reply"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks off"
    if (!values.org.trim()) e.org = "Which team are you flying with?"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (validate()) setSent(true)
  }

  const field = (k: keyof typeof values) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }))
    if (errors[k as keyof Errors]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  return (
    <section id="contact" className="relative mx-auto max-w-4xl px-4 py-24 sm:px-6">
      <FadeUp>
        <div className="glass-strong glass-sheen relative overflow-hidden rounded-[var(--radius-window)] p-8 sm:p-12">
          <div
            className="pointer-events-none absolute -left-16 -top-16 size-56 rounded-full opacity-50 blur-3xl"
            style={{ background: "rgba(46,139,255,0.4)" }}
            aria-hidden
          />
          <div className="relative grid gap-10 md:grid-cols-2">
            <div>
              <span className="glass inline-flex rounded-full px-3.5 py-1 text-xs font-medium text-[var(--color-system-cyan)]">
                Request access
              </span>
              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
                Bring your fleet into spatial
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-dim)]">
                Tell us about your mission and we'll set up a guided spatial demo
                with a WISA mission engineer — usually within two working days.
              </p>
            </div>

            <div className="relative">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass flex h-full min-h-[300px] flex-col items-center justify-center rounded-[var(--radius-window)] p-8 text-center"
                  >
                    <span className="grid size-14 place-items-center rounded-full bg-[var(--color-system-mint)]/20 text-[var(--color-system-mint)]">
                      <CheckCircle2 className="size-8" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold text-[var(--color-ink)]">
                      You're on the list
                    </h3>
                    <p className="mt-2 text-sm text-[var(--color-ink-dim)]">
                      Thanks, {values.name.split(" ")[0] || "commander"}. We'll
                      reach out at {values.email} shortly.
                    </p>
                    <button
                      onClick={() => {
                        setSent(false)
                        setValues({ name: "", email: "", org: "", note: "" })
                      }}
                      className="mt-6 cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-[var(--color-system-cyan)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
                    >
                      Send another request
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col gap-4"
                  >
                    <div className="grid gap-1.5">
                      <Label htmlFor="name" className="text-[var(--color-ink-dim)]">
                        Name
                      </Label>
                      <Input
                        id="name"
                        value={values.name}
                        onChange={field("name")}
                        placeholder="Ada Lovelace"
                        aria-invalid={!!errors.name}
                        className="glass h-11 rounded-2xl text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)]"
                      />
                      {errors.name && (
                        <span className="text-xs text-[var(--color-destructive)]">{errors.name}</span>
                      )}
                    </div>

                    <div className="grid gap-1.5">
                      <Label htmlFor="email" className="text-[var(--color-ink-dim)]">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={values.email}
                        onChange={field("email")}
                        placeholder="ada@mission.space"
                        aria-invalid={!!errors.email}
                        className="glass h-11 rounded-2xl text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)]"
                      />
                      {errors.email && (
                        <span className="text-xs text-[var(--color-destructive)]">{errors.email}</span>
                      )}
                    </div>

                    <div className="grid gap-1.5">
                      <Label htmlFor="org" className="text-[var(--color-ink-dim)]">
                        Organization
                      </Label>
                      <Input
                        id="org"
                        value={values.org}
                        onChange={field("org")}
                        placeholder="Orbital Dynamics Lab"
                        aria-invalid={!!errors.org}
                        className="glass h-11 rounded-2xl text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)]"
                      />
                      {errors.org && (
                        <span className="text-xs text-[var(--color-destructive)]">{errors.org}</span>
                      )}
                    </div>

                    <div className="grid gap-1.5">
                      <Label htmlFor="note" className="text-[var(--color-ink-dim)]">
                        What are you flying? <span className="text-[var(--color-ink-faint)]">(optional)</span>
                      </Label>
                      <textarea
                        id="note"
                        value={values.note}
                        onChange={field("note")}
                        rows={3}
                        placeholder="12 cubesats in LEO, expanding to 40 by Q3…"
                        className={cn(
                          "glass w-full rounded-2xl px-3 py-2.5 text-sm text-[var(--color-ink)] outline-none placeholder:text-[var(--color-ink-faint)] focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
                        )}
                      />
                    </div>

                    <button
                      type="submit"
                      className="mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-system-blue)] px-6 py-3 text-sm font-semibold text-white glow-blue transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
                    >
                      Request spatial demo
                      <Send className="size-4" />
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

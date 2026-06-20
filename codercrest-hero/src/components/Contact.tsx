import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Check, Sparkles, ArrowUpRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; team?: string }

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [team, setTeam] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!name.trim()) e.name = "Tell us who's joining."
    if (!email.trim()) e.email = "We need an email to reach you."
    else if (!emailRe.test(email)) e.email = "That email looks off."
    if (!team.trim()) e.team = "How big is the team?"
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-5xl px-4 py-24 md:py-32">
      <div className="cc-card cc-shimmer relative overflow-hidden p-7 md:p-12">
        <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-center">
          <FadeUp>
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ai)]/12 px-3 py-1 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[var(--color-ai-soft)] ring-1 ring-[var(--color-ai)]/30">
              <Sparkles className="size-3.5" /> join the movement
            </span>
            <h2 className="mt-5 font-[var(--font-display)] text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] md:text-4xl">
              Build a team that's{" "}
              <span className="cc-grad-ai">human + AI</span>
            </h2>
            <p className="mt-4 max-w-md text-[var(--color-ink-dim)]">
              Map the talent you need, track the talent you have, and close your
              gaps. We'll spin up your first skills graph and walk you through it.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-[var(--color-ink-dim)]">
              {["First graph in under a minute", "No card required", "Your data stays yours"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <Check className="size-4 text-[var(--color-ok-soft)]" />
                    {t}
                  </li>
                )
              )}
            </ul>
          </FadeUp>

          <FadeUp delay={0.1}>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-[var(--color-ok)]/40 bg-[var(--color-ok)]/8 p-8 text-center"
                >
                  <span className="grid size-14 place-items-center rounded-full bg-[var(--color-ok)]/18 text-[var(--color-ok-soft)] ring-1 ring-[var(--color-ok)]/40">
                    <Check className="size-7" />
                  </span>
                  <h3 className="mt-5 font-[var(--font-display)] text-xl font-semibold text-[var(--color-ink)]">
                    You're on the list, {name.split(" ")[0] || "friend"}.
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[var(--color-ink-dim)]">
                    The talent agent is warming up your workspace. We'll email{" "}
                    <span className="text-[var(--color-ink)]">{email}</span> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setName("")
                      setEmail("")
                      setTeam("")
                    }}
                    className="mt-6 cursor-pointer text-sm text-[var(--color-ai-soft)] underline-offset-4 hover:underline"
                  >
                    Submit another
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
                  <Field label="Name" error={errors.name}>
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ada Lovelace"
                      aria-invalid={!!errors.name}
                      className="h-11 rounded-xl border-[var(--color-line)] bg-[var(--color-surface-2)] text-[var(--color-ink)] placeholder:text-[var(--color-ink-mute)]"
                    />
                  </Field>
                  <Field label="Work email" error={errors.email}>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ada@yourteam.com"
                      aria-invalid={!!errors.email}
                      className="h-11 rounded-xl border-[var(--color-line)] bg-[var(--color-surface-2)] text-[var(--color-ink)] placeholder:text-[var(--color-ink-mute)]"
                    />
                  </Field>
                  <Field label="Team size" error={errors.team}>
                    <Input
                      value={team}
                      onChange={(e) => setTeam(e.target.value)}
                      placeholder="e.g. 12 engineers"
                      aria-invalid={!!errors.team}
                      className="h-11 rounded-xl border-[var(--color-line)] bg-[var(--color-surface-2)] text-[var(--color-ink)] placeholder:text-[var(--color-ink-mute)]"
                    />
                  </Field>
                  <button
                    type="submit"
                    className="cc-cta mt-1 flex w-full cursor-pointer items-center justify-center gap-2.5 px-6 py-3 text-sm font-medium text-white"
                  >
                    Join the movement
                    <ArrowUpRight className="size-4 text-[var(--color-ok-soft)]" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-mute)]">
        {label}
      </span>
      {children}
      <span
        className={cn(
          "mt-1 block text-xs text-[#f87171] transition-opacity",
          error ? "opacity-100" : "opacity-0"
        )}
      >
        {error || "placeholder"}
      </span>
    </label>
  )
}

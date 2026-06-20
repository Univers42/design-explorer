import { useState, type FormEvent } from "react"
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { AuroraField } from "./AuroraField"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = Partial<Record<"name" | "email" | "message", string>>

const budgets = ["< $10k", "$10k–25k", "$25k–60k", "$60k+"]

export function Contact() {
  const [sent, setSent] = useState(false)
  const [budget, setBudget] = useState(budgets[1])
  const [errors, setErrors] = useState<Errors>({})

  const validate = (data: FormData): Errors => {
    const e: Errors = {}
    const name = (data.get("name") as string)?.trim()
    const email = (data.get("email") as string)?.trim()
    const message = (data.get("message") as string)?.trim()
    if (!name) e.name = "Tell us who you are."
    if (!email) e.email = "We need an email to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "That email looks off."
    if (!message || message.length < 10) e.message = "A little more detail, please."
    return e
  }

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const form = ev.currentTarget
    const data = new FormData(form)
    const e = validate(data)
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
      form.reset()
    }
  }

  return (
    <section id="connect" className="relative overflow-hidden bg-night-950 py-24">
      <AuroraField />
      <div className="pointer-events-none absolute inset-0 bg-night-950/40" />

      <div className="relative z-10 mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
        <div className="max-w-xl">
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-aurora-cyan">
            Connect
          </span>
          <h2 className="glow-text mt-4 text-4xl font-medium leading-[1.05] text-ink sm:text-6xl">
            Let's make your category
            <span className="text-aurora"> glow.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-dim">
            Tell us where you're headed. We'll come back with a point of view,
            a rough plan, and the first spark of an idea.
          </p>

          <div className="mt-10 space-y-3 text-[15px] text-ink-dim">
            <p className="flex items-center gap-3">
              <Sparkles className="size-4 text-aurora-magenta" />
              hello@axion.studio
            </p>
            <p className="flex items-center gap-3">
              <Sparkles className="size-4 text-aurora-blue" />
              Remote-first · London · NYC
            </p>
          </div>
        </div>

        <div className="ring-aurora rounded-aurora glass p-7 sm:p-9">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <span className="aurora-cta mb-5 grid size-16 place-items-center rounded-full text-white">
                  <CheckCircle2 className="size-8" />
                </span>
                <h3 className="text-2xl font-semibold tracking-tight text-ink">
                  Message received.
                </h3>
                <p className="mt-2 max-w-sm text-[15px] text-ink-dim">
                  Thanks for reaching out. A real human from Axion will reply within
                  one business day.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 cursor-pointer text-sm font-medium text-aurora-cyan hover:underline"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={onSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" name="name" placeholder="Ada Lovelace" error={errors.name} />
                  <Field label="Email" name="email" type="email" placeholder="ada@brand.com" error={errors.email} />
                </div>
                <Field label="Company" name="company" placeholder="Brand, Inc. (optional)" />

                <div>
                  <Label className="mb-2 text-ink-dim">Budget</Label>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={cn(
                          "cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all",
                          budget === b
                            ? "aurora-cta text-white"
                            : "bg-white/5 text-ink-dim ring-1 ring-white/10 hover:bg-white/10"
                        )}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="message" className="mb-2 text-ink-dim">
                    Project
                  </Label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="What are you building, and where do you want it to go?"
                    className={cn(
                      "w-full rounded-xl border bg-white/5 px-3.5 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink-faint focus-visible:ring-2 focus-visible:ring-aurora-cyan",
                      errors.message ? "border-aurora-magenta" : "border-white/10"
                    )}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-[13px] text-aurora-magenta">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-full aurora-cta py-3.5 text-sm font-semibold text-white"
                >
                  Send it our way
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-rotate-45" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  error,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  error?: string
}) {
  return (
    <div>
      <Label htmlFor={name} className="mb-2 text-ink-dim">
        {label}
      </Label>
      <Input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={cn(
          "h-11 rounded-xl border bg-white/5 px-3.5 text-[15px] text-ink placeholder:text-ink-faint focus-visible:ring-2 focus-visible:ring-aurora-cyan",
          error ? "border-aurora-magenta" : "border-white/10"
        )}
      />
      {error && <p className="mt-1.5 text-[13px] text-aurora-magenta">{error}</p>}
    </div>
  )
}

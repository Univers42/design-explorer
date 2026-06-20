import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Clock,
  Lock,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type Errors = Partial<Record<"name" | "email" | "url", string>>

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function BookForm() {
  const [values, setValues] = useState({ name: "", email: "", url: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle")

  const set = (k: keyof typeof values, v: string) => {
    setValues((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const validate = (): Errors => {
    const e: Errors = {}
    if (values.name.trim().length < 2) e.name = "Please enter your name."
    if (!emailRe.test(values.email.trim())) e.email = "Enter a valid email."
    if (values.url.trim().length < 3) e.url = "Add the site you want audited."
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    setStatus("loading")
    window.setTimeout(() => setStatus("done"), 1200)
  }

  const fields = [
    { k: "name" as const, label: "Your name", type: "text", ph: "Jordan Lee", auto: "name" },
    { k: "email" as const, label: "Work email", type: "email", ph: "you@company.com", auto: "email" },
    { k: "url" as const, label: "Site to audit", type: "text", ph: "company.com", auto: "url" },
  ]

  return (
    <section id="book" className="scroll-mt-28 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,600px)] lg:items-center">
          {/* Value prop + trust column */}
          <div>
            <span className="eyebrow text-accent">Free audit · 2 slots left</span>
            <h2 className="display mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Find your conversion leaks — free
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Tell us where to look. Within 48 hours you'll get a written
              teardown of exactly where your funnel loses revenue, plus the
              quick wins to fix it. No commitment.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                { icon: Clock, t: "Written report in 48 hours" },
                { icon: ShieldCheck, t: "120+ teams · 99.99% uptime SLA" },
                { icon: Lock, t: "Your data stays private — never sold" },
              ].map((row) => (
                <li key={row.t} className="flex items-center gap-3 text-sm font-medium">
                  <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                    <row.icon className="size-4.5" />
                  </span>
                  {row.t}
                </li>
              ))}
            </ul>
          </div>

          {/* The form — high-contrast, focus rings, success state */}
          <div className="card-surface relative w-full max-w-[var(--form-max-width)] justify-self-end p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {status === "done" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <span className="grid size-16 place-items-center rounded-full bg-[var(--color-success)]/12 text-[var(--color-success)] animate-[pulse-ring_1.8s_ease-out_infinite]">
                    <CheckCircle2 className="size-9" />
                  </span>
                  <h3 className="display mt-5 text-2xl font-extrabold">
                    You're booked in
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    Thanks{values.name ? `, ${values.name.split(" ")[0]}` : ""}! Your
                    free audit of{" "}
                    <span className="font-semibold text-foreground">
                      {values.url || "your site"}
                    </span>{" "}
                    is queued. Watch your inbox at{" "}
                    <span className="font-semibold text-foreground">
                      {values.email}
                    </span>{" "}
                    within 48 hours.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6"
                    onClick={() => {
                      setValues({ name: "", email: "", url: "" })
                      setStatus("idle")
                    }}
                  >
                    Book another
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  noValidate
                  className="flex flex-col gap-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold">Book your free audit</h3>
                    <span className="rounded-full bg-[var(--color-urgency)]/12 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-[var(--color-urgency)]">
                      No card
                    </span>
                  </div>

                  {fields.map((f) => (
                    <div key={f.k} className="flex flex-col gap-1.5">
                      <label
                        htmlFor={f.k}
                        className="text-sm font-medium text-foreground"
                      >
                        {f.label}
                      </label>
                      <Input
                        id={f.k}
                        type={f.type}
                        autoComplete={f.auto}
                        placeholder={f.ph}
                        value={values[f.k]}
                        onChange={(e) => set(f.k, e.target.value)}
                        aria-invalid={!!errors[f.k]}
                        aria-describedby={errors[f.k] ? `${f.k}-err` : undefined}
                      />
                      {errors[f.k] && (
                        <span
                          id={`${f.k}-err`}
                          className="text-xs font-medium text-destructive"
                        >
                          {errors[f.k]}
                        </span>
                      )}
                    </div>
                  ))}

                  <Button
                    type="submit"
                    variant="cta"
                    size="lg"
                    disabled={status === "loading"}
                    className={cn("mt-1 w-full", status === "loading" && "opacity-90")}
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" /> Securing your slot…
                      </>
                    ) : (
                      <>
                        Claim my free audit <ArrowRight className="size-4" />
                      </>
                    )}
                  </Button>

                  <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
                    <Lock className="size-3" /> Spam-free. Unsubscribe anytime.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

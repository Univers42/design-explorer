import * as React from "react"
import { CheckCircle2, Loader2, AlertCircle, ArrowRight } from "lucide-react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

type Field = "name" | "email" | "company"
type Errors = Partial<Record<Field, string>>
type Status = "idle" | "submitting" | "success"

function validate(v: Record<Field, string>): Errors {
  const e: Errors = {}
  if (!v.name.trim()) e.name = "Please enter your name."
  else if (v.name.trim().length < 2) e.name = "That name looks too short."
  if (!v.email.trim()) e.email = "Please enter your work email."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter a valid email address."
  if (!v.company.trim()) e.company = "Please tell us your company."
  return e
}

export function FinalCta() {
  const [values, setValues] = React.useState<Record<Field, string>>({ name: "", email: "", company: "" })
  const [errors, setErrors] = React.useState<Errors>({})
  const [touched, setTouched] = React.useState<Partial<Record<Field, boolean>>>({})
  const [status, setStatus] = React.useState<Status>("idle")

  function onChange(f: Field, val: string) {
    const next = { ...values, [f]: val }
    setValues(next)
    if (touched[f]) setErrors(validate(next))
  }
  function onBlur(f: Field) {
    setTouched((t) => ({ ...t, [f]: true }))
    setErrors(validate(values))
  }
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    setTouched({ name: true, email: true, company: true })
    if (Object.keys(found).length) {
      document.querySelector<HTMLInputElement>('#cta [data-invalid="true"]')?.focus()
      return
    }
    setStatus("submitting")
    await new Promise((r) => setTimeout(r, 1400))
    setStatus("success")
  }

  return (
    <section id="cta" className="border-t border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-16">
            <div className="bg-dots pointer-events-none absolute inset-0 opacity-50" />
            <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/30 blur-3xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Ready to run your company on one platform?
                </h2>
                <p className="mt-4 max-w-md text-lg text-primary-foreground/75">
                  Book a 30-minute demo and we'll show you exactly how Orbio replaces your stack.
                  Or start free in minutes — no credit card required.
                </p>
                <ul className="mt-6 space-y-2 text-sm text-primary-foreground/80">
                  {["Personalized to your team", "Migration & onboarding included", "Cancel anytime"].map(
                    (b) => (
                      <li key={b} className="flex items-center gap-2">
                        <CheckCircle2 className="size-4 text-success" />
                        {b}
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/95 p-6 text-foreground shadow-[var(--shadow-lift)] backdrop-blur sm:p-8">
                {status === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-center gap-4 py-6 text-center"
                  >
                    <div className="flex size-14 items-center justify-center rounded-full bg-success/10">
                      <CheckCircle2 className="size-8 text-success" />
                    </div>
                    <h3 className="text-lg font-bold">Thanks, {values.name.split(" ")[0]}!</h3>
                    <p className="text-sm text-muted-foreground">
                      We'll email{" "}
                      <span className="font-medium text-foreground">{values.email}</span> within one
                      business day to book your Orbio demo.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <h3 className="text-lg font-bold">Book your demo</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Tell us a bit about your team and we'll be in touch.
                    </p>
                    <form onSubmit={onSubmit} noValidate className="mt-5 grid gap-4">
                      <Field
                        id="cta-name"
                        label="Full name"
                        field="name"
                        value={values.name}
                        error={touched.name ? errors.name : undefined}
                        onChange={onChange}
                        onBlur={onBlur}
                        placeholder="Jordan Lee"
                        autoComplete="name"
                      />
                      <Field
                        id="cta-email"
                        label="Work email"
                        field="email"
                        type="email"
                        value={values.email}
                        error={touched.email ? errors.email : undefined}
                        onChange={onChange}
                        onBlur={onBlur}
                        placeholder="jordan@company.com"
                        autoComplete="email"
                      />
                      <Field
                        id="cta-company"
                        label="Company"
                        field="company"
                        value={values.company}
                        error={touched.company ? errors.company : undefined}
                        onChange={onChange}
                        onBlur={onBlur}
                        placeholder="Acme Inc."
                        autoComplete="organization"
                      />
                      <Button
                        type="submit"
                        variant="brand"
                        size="lg"
                        disabled={status === "submitting"}
                        className="mt-1 w-full"
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2 className="size-4 animate-spin" />
                            Sending…
                          </>
                        ) : (
                          <>
                            Book my demo
                            <ArrowRight className="size-4" />
                          </>
                        )}
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  field,
  value,
  error,
  onChange,
  onBlur,
  type = "text",
  placeholder,
  autoComplete,
}: {
  id: string
  label: string
  field: Field
  value: string
  error?: string
  onChange: (f: Field, v: string) => void
  onBlur: (f: Field) => void
  type?: string
  placeholder?: string
  autoComplete?: string
}) {
  const invalid = Boolean(error)
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>
        {label} <span className="text-destructive">*</span>
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={invalid}
        data-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
        onChange={(e) => onChange(field, e.target.value)}
        onBlur={() => onBlur(field)}
      />
      {invalid && (
        <p id={`${id}-error`} role="alert" className={cn("flex items-center gap-1 text-xs font-medium text-destructive")}>
          <AlertCircle className="size-3.5" />
          {error}
        </p>
      )}
    </div>
  )
}

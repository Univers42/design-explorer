import { useState, type FormEvent } from "react"
import { cn } from "@/lib/utils"
import { Check, Shield, ArrowRight, Lock } from "./Icons"

type Errors = { name?: string; email?: string; company?: string }

const planOptions = ["Starter", "Professional", "Enterprise", "Not sure yet"]

export function Contact() {
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const [plan, setPlan] = useState("Professional")

  function validate(form: HTMLFormElement): Errors {
    const data = new FormData(form)
    const next: Errors = {}
    const name = String(data.get("name") || "").trim()
    const email = String(data.get("email") || "").trim()
    const company = String(data.get("company") || "").trim()
    if (name.length < 2) next.name = "Please enter your full name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid work email."
    if (company.length < 2) next.company = "Tell us your organization."
    return next
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next = validate(e.currentTarget)
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSent(true)
      e.currentTarget.reset()
      setPlan("Professional")
    }
  }

  const field =
    "h-12 w-full rounded-lg border border-[var(--color-line)] bg-white px-4 font-[var(--font-body)] text-[1rem] text-[var(--color-navy)] outline-none transition-colors placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-brand)] focus:ring-4 focus:ring-[var(--color-brand)]/12"

  return (
    <section id="contact" className="scroll-mt-24 bg-[var(--color-navy)] py-24 text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        {/* Left: reassurance */}
        <div>
          <span className="eyebrow mb-4 text-[var(--color-gold-bright)]">Talk to us</span>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-600 text-white">
            Start risk-free, or book a security review
          </h2>
          <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-[rgba(226,232,240,0.82)]">
            Tell us about your team and a specialist will reach out within one
            business day with a tailored plan, your security documentation, and
            a sandbox to evaluate Forma AI.
          </p>

          <ul className="mt-8 space-y-3.5">
            {[
              "30-day money-back guarantee on paid plans",
              "SOC 2, ISO 27001 & DPA provided on request",
              "Migration support and onboarding included",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-[0.98rem] text-[rgba(226,232,240,0.9)]">
                <span className="grid h-6 w-6 flex-none place-items-center rounded-md bg-[rgba(255,255,255,0.1)] text-[var(--color-gold-bright)]">
                  <Check width={14} height={14} />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 inline-flex items-center gap-2 rounded-lg border border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.05)] px-4 py-2.5 text-[0.85rem] text-[rgba(226,232,240,0.82)]">
            <Lock width={16} height={16} className="text-[var(--color-verify)]" />
            Your details are encrypted and never shared.
          </div>
        </div>

        {/* Right: form card */}
        <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-card)] p-7 text-[var(--color-navy)] shadow-[var(--shadow-3)] sm:p-9">
          {sent ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-[var(--color-verify-bg)] text-[var(--color-verify)]">
                <Check width={30} height={30} />
              </span>
              <h3 className="mt-5 text-[1.7rem] font-600 text-[var(--color-navy)]">
                Request received
              </h3>
              <p className="mt-3 max-w-sm text-[1rem] text-[var(--color-muted)]">
                Thank you. A Forma AI specialist will be in touch within one
                business day. Check your inbox for a confirmation and your
                security packet.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="btn-ghost mt-7"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <h3 className="font-[var(--font-display)] text-[1.55rem] font-600 text-[var(--color-navy)]">
                Get your tailored quote
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block font-[var(--font-sans)] text-[0.85rem] font-600 text-[var(--color-navy-700)]">
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Jordan Avery"
                    aria-invalid={!!errors.name}
                    className={cn(field, errors.name && "border-[var(--color-destructive)] focus:ring-[var(--color-destructive)]/15")}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-[0.8rem] font-500 text-[var(--color-destructive)]">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="company" className="mb-1.5 block font-[var(--font-sans)] text-[0.85rem] font-600 text-[var(--color-navy-700)]">
                    Organization
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Acme Inc."
                    aria-invalid={!!errors.company}
                    className={cn(field, errors.company && "border-[var(--color-destructive)] focus:ring-[var(--color-destructive)]/15")}
                  />
                  {errors.company && (
                    <p className="mt-1.5 text-[0.8rem] font-500 text-[var(--color-destructive)]">{errors.company}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block font-[var(--font-sans)] text-[0.85rem] font-600 text-[var(--color-navy-700)]">
                  Work email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="jordan@acme.com"
                  aria-invalid={!!errors.email}
                  className={cn(field, errors.email && "border-[var(--color-destructive)] focus:ring-[var(--color-destructive)]/15")}
                />
                {errors.email && (
                  <p className="mt-1.5 text-[0.8rem] font-500 text-[var(--color-destructive)]">{errors.email}</p>
                )}
              </div>

              <div>
                <span className="mb-1.5 block font-[var(--font-sans)] text-[0.85rem] font-600 text-[var(--color-navy-700)]">
                  Plan of interest
                </span>
                <div className="flex flex-wrap gap-2">
                  {planOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={plan === opt}
                      onClick={() => setPlan(opt)}
                      className={cn(
                        "rounded-lg border px-3.5 py-2 font-[var(--font-sans)] text-[0.85rem] font-600 transition-colors",
                        plan === opt
                          ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white"
                          : "border-[var(--color-line)] bg-white text-[var(--color-navy-700)] hover:border-[var(--color-brand)]/50"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <input type="hidden" name="plan" value={plan} />
              </div>

              <button type="submit" className="btn-primary w-full">
                Request my quote <ArrowRight width={18} height={18} />
              </button>

              <p className="flex items-center justify-center gap-2 text-[0.8rem] text-[var(--color-muted)]">
                <Shield width={15} height={15} className="text-[var(--color-verify)]" />
                No spam. By submitting you agree to our privacy policy.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

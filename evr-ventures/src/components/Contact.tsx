import { useState } from "react"
import { CheckCircle2, Lock, ShieldCheck, ArrowRight } from "lucide-react"
import { Reveal } from "./Reveal"

type Errors = Partial<Record<"name" | "email" | "org" | "message", string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    org: "",
    message: "",
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Please enter your name."
    if (!values.email.trim()) e.email = "Please enter your email."
    else if (!EMAIL_RE.test(values.email)) e.email = "Enter a valid email address."
    if (!values.org.trim()) e.org = "Tell us which institution you represent."
    if (values.message.trim().length < 12)
      e.message = "Please add a little more detail (12+ characters)."
    return e
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSubmitted(true)
    }
  }

  function update(key: keyof typeof values, val: string) {
    setValues((v) => ({ ...v, [key]: val }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const fieldBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-navy placeholder:text-ink/40 outline-none transition focus:border-trust focus:ring-2 focus:ring-trust/30"

  return (
    <section id="contact" className="bg-navy py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-2 lg:items-start">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold-deep" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep">
              Investor relations
            </span>
          </div>
          <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
            Start a confidential conversation.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/65">
            For qualified purchasers and institutional limited partners. Share a
            few details and our IR team will respond within one business day with
            our DDQ, audited statements and current fund terms.
          </p>

          <ul className="mt-10 space-y-4">
            {[
              { icon: Lock, text: "Encrypted intake — your information is never shared." },
              { icon: ShieldCheck, text: "SOC 2 Type II audited controls and segregated custody." },
              { icon: CheckCircle2, text: "One-business-day response from a named partner." },
            ].map((item) => (
              <li key={item.text} className="flex items-start gap-3">
                <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-green" />
                <span className="text-white/80">{item.text}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-white/10 bg-white p-8 text-ink shadow-authority-lg">
            {submitted ? (
              <div className="flex flex-col items-center py-10 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green/15 text-green trust-pulse">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-6 font-display text-2xl text-navy">
                  Request received.
                </h3>
                <p className="mt-3 max-w-sm text-ink/65">
                  Thank you, {values.name.split(" ")[0] || "there"}. A member of
                  our investor relations team will be in touch within one
                  business day.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setValues({ name: "", email: "", org: "", message: "" })
                  }}
                  className="mt-8 cursor-pointer rounded-full border border-navy/20 px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy">
                    Full name
                  </label>
                  <input
                    id="name"
                    className={fieldBase}
                    value={values.name}
                    onChange={(e) => update("name", e.target.value)}
                    aria-invalid={!!errors.name}
                    placeholder="Jane Allocator"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-sm text-destructive">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
                    Work email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={fieldBase}
                    value={values.email}
                    onChange={(e) => update("email", e.target.value)}
                    aria-invalid={!!errors.email}
                    placeholder="jane@institution.com"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="org" className="mb-1.5 block text-sm font-medium text-navy">
                    Institution
                  </label>
                  <input
                    id="org"
                    className={fieldBase}
                    value={values.org}
                    onChange={(e) => update("org", e.target.value)}
                    aria-invalid={!!errors.org}
                    placeholder="Pension, endowment or family office"
                  />
                  {errors.org && (
                    <p className="mt-1.5 text-sm text-destructive">{errors.org}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
                    How can we help?
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className={`${fieldBase} resize-none`}
                    value={values.message}
                    onChange={(e) => update("message", e.target.value)}
                    aria-invalid={!!errors.message}
                    placeholder="Mandate, allocation size and timeline…"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-sm text-destructive">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[hsl(220,70%,78%)] to-[hsl(40,80%,82%)] px-6 py-3.5 text-sm font-semibold uppercase tracking-widest text-black transition-transform hover:scale-[1.01]"
                >
                  Request information
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <p className="flex items-center justify-center gap-1.5 text-xs text-ink/50">
                  <Lock className="h-3.5 w-3.5" />
                  Secured intake · we never share your data.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

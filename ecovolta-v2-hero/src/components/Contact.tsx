import { useState } from "react"
import { Loader2, Check, ArrowRight } from "lucide-react"
import { SectionHeading } from "./SectionHeading"
import { Reveal } from "./Reveal"
import { TapButton } from "./TapButton"
import { cn } from "@/lib/utils"

type Status = "idle" | "submitting" | "success"
type Errors = { name?: string; email?: string }

function Field({
  label,
  id,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
}: {
  label: string
  id: string
  type?: string
  value: string
  onChange: (v: string) => void
  error?: string
  placeholder?: string
}) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <label
        htmlFor={id}
        className={cn(
          "mb-1.5 block text-sm transition-colors duration-100",
          error ? "text-[var(--color-error)]" : focused ? "text-accent" : "text-ink-soft"
        )}
        style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className={cn(
          "h-12 w-full rounded-xl border bg-white px-4 text-[15px] text-ink outline-none transition-all duration-150 placeholder:text-muted/70",
          error
            ? "shake border-[var(--color-error)] ring-2 ring-[rgba(239,68,68,0.18)]"
            : "border-line-strong focus:border-accent focus:ring-2 focus:ring-[rgba(54,140,251,0.18)]"
        )}
        style={{ fontFamily: "var(--font-sans)" }}
      />
      <div
        className={cn(
          "grid transition-all duration-150",
          error ? "mt-1.5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <span className="overflow-hidden text-xs text-[var(--color-error)]">{error}</span>
      </div>
    </div>
  )
}

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>("idle")

  const validate = (): boolean => {
    const e: Errors = {}
    if (!name.trim()) e.name = "Please tell us your name."
    if (!email.trim()) e.email = "An email is required."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "That doesn't look like a valid email."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (status === "submitting") return
    if (!validate()) return
    setStatus("submitting")
    // simulated async submit — shows the loading micro-interaction
    window.setTimeout(() => setStatus("success"), 1100)
  }

  return (
    <section id="contact" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-[1110px] px-6">
        <div className="tactile overflow-hidden rounded-[28px] border border-line bg-gradient-to-br from-white/90 to-[#f3f7ff]/90 shadow-[0_30px_90px_rgba(16,24,32,0.12)] backdrop-blur-xl">
          <div className="grid lg:grid-cols-[1.1fr_1fr]">
            {/* copy */}
            <div className="border-line p-8 lg:border-r lg:p-12">
              <SectionHeading
                eyebrow="Get started"
                title="Put your outbound on"
                accent="autopilot."
              />
              <Reveal delay={120}>
                <ul className="mx-auto mt-8 max-w-sm space-y-3 text-left">
                  {[
                    "Live in under an hour — no CSV wrangling",
                    "Your first personalized sequence, free",
                    "Cancel anytime, keep your booked meetings",
                  ].map((t) => (
                    <li key={t} className="flex items-center gap-3 text-sm text-ink-soft">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[rgba(34,197,94,0.14)]">
                        <Check className="size-3.5 text-[var(--color-success)]" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* form / success */}
            <div className="p-8 lg:p-12">
              {status === "success" ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <div className="pop-in flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(34,197,94,0.14)]">
                    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
                      <path
                        className="check-path"
                        d="M5 13l4 4L19 7"
                        stroke="var(--color-success)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3
                    className="mt-5 text-2xl text-ink"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    You're on the list, {name.split(" ")[0] || "friend"}.
                  </h3>
                  <p
                    className="mt-2 max-w-xs text-sm text-ink-soft/80"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Your agent is warming up. We'll email {email} with next steps in a moment.
                  </p>
                  <TapButton
                    onClick={() => {
                      setStatus("idle")
                      setName("")
                      setEmail("")
                      setCompany("")
                      setErrors({})
                    }}
                    className="btn-light mt-6 flex h-11 items-center justify-center rounded-xl px-5 text-sm"
                    style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}
                  >
                    Submit another
                  </TapButton>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="space-y-4">
                  <Field
                    label="Full name"
                    id="name"
                    value={name}
                    onChange={(v) => {
                      setName(v)
                      if (errors.name) setErrors((e) => ({ ...e, name: undefined }))
                    }}
                    error={errors.name}
                    placeholder="Dana Rivera"
                  />
                  <Field
                    label="Work email"
                    id="email"
                    type="email"
                    value={email}
                    onChange={(v) => {
                      setEmail(v)
                      if (errors.email) setErrors((e) => ({ ...e, email: undefined }))
                    }}
                    error={errors.email}
                    placeholder="dana@company.com"
                  />
                  <Field
                    label="Company (optional)"
                    id="company"
                    value={company}
                    onChange={setCompany}
                    placeholder="EcoVolta"
                  />
                  <TapButton
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn-dark group mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl text-[15px] disabled:cursor-wait disabled:opacity-90"
                    style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="spinner size-4" />
                        Spinning up your agent…
                      </>
                    ) : (
                      <>
                        Get started
                        <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" />
                      </>
                    )}
                  </TapButton>
                  <p className="text-center text-xs text-muted" style={{ fontFamily: "var(--font-sans)" }}>
                    No credit card. Your first sequence is on us.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

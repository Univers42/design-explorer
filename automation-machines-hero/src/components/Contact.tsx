import { useState } from "react"
import { CheckCircle2, Send, Loader2 } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

/* MD3 outlined text field with floating label */
function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  textarea,
}: {
  id: string
  label: string
  type?: string
  value: string
  onChange: (v: string) => void
  error?: string
  textarea?: boolean
}) {
  const shared =
    "peer w-full rounded-[14px] border bg-[var(--color-surface-container-lowest)] px-4 pb-2.5 pt-6 text-[var(--color-on-surface)] outline-none transition-colors placeholder:text-transparent"
  const borderCls = error
    ? "border-[var(--color-error)] focus:border-[var(--color-error)]"
    : "border-[var(--color-outline)] focus:border-[var(--color-primary)] focus:border-2"
  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={id}
          rows={4}
          placeholder={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(shared, borderCls, "resize-none")}
        />
      ) : (
        <input
          id={id}
          type={type}
          placeholder={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(shared, borderCls)}
        />
      )}
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-3 top-2 rounded bg-[var(--color-surface-container-lowest)] px-1 text-xs font-medium transition-all",
          "peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal",
          "peer-focus:top-2 peer-focus:text-xs peer-focus:font-medium",
          error
            ? "text-[var(--color-error)] peer-placeholder-shown:text-[var(--color-on-surface-variant)] peer-focus:text-[var(--color-error)]"
            : "text-[var(--color-primary)] peer-placeholder-shown:text-[var(--color-on-surface-variant)] peer-focus:text-[var(--color-primary)]"
        )}
      >
        {label}
      </label>
      {error && (
        <p className="mt-1.5 px-3 text-xs text-[var(--color-error)]">{error}</p>
      )}
    </div>
  )
}

export default function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle")

  const validate = () => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Enter a valid work email."
    if (message.trim().length < 10)
      e.message = "A little more detail helps (10+ chars)."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus("sending")
    setTimeout(() => setStatus("done"), 1100)
  }

  return (
    <section
      id="contact"
      className="bg-[var(--color-surface-container-low)] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <Reveal>
          <span className="inline-flex rounded-full bg-[var(--color-secondary-container)] px-4 py-1.5 text-sm font-medium text-[var(--color-on-secondary-container)]">
            Request a demo
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[var(--color-on-background)] sm:text-4xl lg:text-5xl">
            Bring a part. We'll automate it.
          </h2>
          <p className="mt-4 max-w-md text-lg text-[var(--color-on-surface-variant)]">
            Tell us about your line and we'll send a tonal proposal with a digital
            twin and a same-day commissioning plan.
          </p>
          <ul className="mt-7 space-y-3">
            {[
              "Live cell demo within 5 business days",
              "Digital twin of your tact time",
              "Fixed monthly price, no integration fees",
            ].map((t) => (
              <li
                key={t}
                className="flex items-center gap-3 text-[var(--color-on-surface-variant)]"
              >
                <span className="grid size-6 place-items-center rounded-full bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)]">
                  <CheckCircle2 className="size-4" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[28px] bg-[var(--color-surface-container-lowest)] p-7 md3-elev-3 sm:p-9">
            {status === "done" ? (
              <div className="flex flex-col items-center py-12 text-center">
                <span className="grid size-20 place-items-center rounded-full bg-[var(--color-tertiary-container)] text-[var(--color-on-tertiary-container)] md3-elev-2">
                  <CheckCircle2 className="size-10" />
                </span>
                <h3 className="mt-6 text-2xl font-bold text-[var(--color-on-surface)]">
                  Request received.
                </h3>
                <p className="mt-2 max-w-sm text-[var(--color-on-surface-variant)]">
                  Thanks, {name.split(" ")[0] || "there"} — an Atria engineer will
                  reach out at {email} within one business day.
                </p>
                <Button
                  variant="tonal"
                  className="mt-7"
                  onClick={() => {
                    setStatus("idle")
                    setName("")
                    setEmail("")
                    setMessage("")
                    setErrors({})
                  }}
                >
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <Field
                  id="name"
                  label="Full name"
                  value={name}
                  onChange={(v) => {
                    setName(v)
                    setErrors((e) => ({ ...e, name: undefined }))
                  }}
                  error={errors.name}
                />
                <Field
                  id="email"
                  label="Work email"
                  type="email"
                  value={email}
                  onChange={(v) => {
                    setEmail(v)
                    setErrors((e) => ({ ...e, email: undefined }))
                  }}
                  error={errors.email}
                />
                <Field
                  id="message"
                  label="What are you making?"
                  value={message}
                  onChange={(v) => {
                    setMessage(v)
                    setErrors((e) => ({ ...e, message: undefined }))
                  }}
                  error={errors.message}
                  textarea
                />
                <Button
                  type="submit"
                  size="lg"
                  variant="filled"
                  className="w-full"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="size-5 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Request a demo
                      <Send className="size-5" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

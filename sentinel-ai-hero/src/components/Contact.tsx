import { useState, type FormEvent } from "react"
import { CheckCircle2, ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = Partial<Record<"name" | "email" | "company" | "message", string>>

export function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})

  function validate(data: FormData): Errors {
    const e: Errors = {}
    const name = String(data.get("name") || "").trim()
    const email = String(data.get("email") || "").trim()
    const company = String(data.get("company") || "").trim()
    const message = String(data.get("message") || "").trim()
    if (name.length < 2) e.name = "Tell us who to reach."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Enter a valid work email."
    if (company.length < 2) e.company = "Company is required."
    if (message.length < 10) e.message = "A little more detail, please."
    return e
  }

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    const data = new FormData(ev.currentTarget)
    const e = validate(data)
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24 lg:px-16">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            // Get a quote
          </span>
          <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-foreground md:text-5xl">
            Deploy a grid that{" "}
            <span className="rgb-split text-foreground">never blinks.</span>
          </h2>
          <p className="mt-4 max-w-md font-mono text-sm leading-relaxed text-muted-foreground">
            Tell us about your sites. We'll scope an AI defense grid, give you a
            fixed quote, and have you live in days — not months.
          </p>
          <ul className="mt-8 space-y-3 font-mono text-sm text-foreground/90">
            <li className="flex items-center gap-3">
              <ShieldAlert className="size-4 text-primary" /> No-obligation
              security audit
            </li>
            <li className="flex items-center gap-3">
              <ShieldAlert className="size-4 text-primary" /> Fixed-price,
              4-day deployment
            </li>
            <li className="flex items-center gap-3">
              <ShieldAlert className="size-4 text-primary" /> 24/7 monitored
              response cell
            </li>
          </ul>
        </div>

        <div className="scanlines relative border border-border bg-card p-8">
          {sent ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="aberrate size-14 text-primary" />
              <h3 className="rgb-split mt-6 text-2xl font-bold uppercase text-foreground">
                Transmission received
              </h3>
              <p className="mt-3 max-w-xs font-mono text-sm text-muted-foreground">
                Your request is in the queue. A Sentinel security architect will
                reach out within one business day.
              </p>
              <Button
                onClick={() => setSent(false)}
                className="mt-8 cursor-pointer rounded-md bg-nav-button font-mono text-xs uppercase tracking-widest text-foreground hover:bg-secondary"
              >
                Send another
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <Field
                id="name"
                label="Full name"
                placeholder="Ada Lovelace"
                error={errors.name}
              />
              <Field
                id="email"
                type="email"
                label="Work email"
                placeholder="ada@acme.com"
                error={errors.email}
              />
              <Field
                id="company"
                label="Company"
                placeholder="Acme Defense Corp."
                error={errors.company}
              />
              <div>
                <Label
                  htmlFor="message"
                  className="font-mono text-xs uppercase tracking-widest text-muted-foreground"
                >
                  What needs protecting?
                </Label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="3 warehouses, 40 cameras, after-hours intrusion risk…"
                  aria-invalid={!!errors.message}
                  className="mt-2 w-full resize-none rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm text-foreground outline-none transition-[box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-[invalid=true]:border-destructive"
                />
                {errors.message && (
                  <p className="mt-1.5 font-mono text-xs text-destructive">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full cursor-pointer rounded-md bg-primary font-mono text-xs uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_24px_-6px_var(--primary)] active:scale-[0.98]"
              >
                Request quote
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
  error,
}: {
  id: string
  label: string
  type?: string
  placeholder?: string
  error?: string
}) {
  return (
    <div>
      <Label
        htmlFor={id}
        className="font-mono text-xs uppercase tracking-widest text-muted-foreground"
      >
        {label}
      </Label>
      <Input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        aria-invalid={!!error}
        className="mt-2 font-mono text-sm"
      />
      {error && (
        <p className="mt-1.5 font-mono text-xs text-destructive">{error}</p>
      )}
    </div>
  )
}

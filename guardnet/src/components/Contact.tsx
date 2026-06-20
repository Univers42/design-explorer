import { useState, type FormEvent } from "react"
import { Check, ArrowRight, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FadeUp } from "@/components/FadeUp"

type Errors = { name?: string; email?: string; company?: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [values, setValues] = useState({ name: "", email: "", company: "" })

  function validate(): boolean {
    const next: Errors = {}
    if (!values.name.trim()) next.name = "Please tell us your name."
    if (!values.email.trim()) next.email = "Work email is required."
    else if (!EMAIL_RE.test(values.email.trim()))
      next.email = "That doesn't look like a valid email."
    if (!values.company.trim()) next.company = "Company is required."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (validate()) setSent(true)
  }

  function update(field: keyof typeof values, v: string) {
    setValues((s) => ({ ...s, [field]: v }))
    if (errors[field]) setErrors((s) => ({ ...s, [field]: undefined }))
  }

  return (
    <section id="contact" className="scroll-mt-24 px-5 py-24 sm:px-6 md:px-10">
      <FadeUp className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-card p-8 md:p-14">
          <div className="gn-grid pointer-events-none absolute inset-0 opacity-30" />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-30 blur-3xl [background:radial-gradient(circle,var(--signal),transparent_70%)]"
          />

          <div className="relative grid items-start gap-10 md:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-signal/30 bg-signal/10 px-3 py-1 text-xs font-medium text-signal">
                <ShieldCheck className="size-3.5" />
                start today
              </span>
              <h2 className="hero-title font-display mt-6 text-4xl font-medium tracking-tight md:text-5xl">
                lock it down in a day.
              </h2>
              <p className="mt-4 max-w-md text-base font-light text-white/65">
                Tell us about your stack and we'll spin up a zero-knowledge
                workspace with render credits — no card required.
              </p>
              <ul className="mt-6 space-y-2 text-sm font-light text-white/55">
                <li>· Same-day deployment</li>
                <li>· SOC 2 &amp; ISO 27001 covered</li>
                <li>· Talk to a real security engineer</li>
              </ul>
            </div>

            {sent ? (
              <div className="rounded-2xl border border-signal/30 bg-white/5 p-8">
                <div className="grid size-12 place-items-center rounded-full bg-signal/15 text-signal">
                  <Check className="size-6" />
                </div>
                <h3 className="font-display mt-4 text-2xl font-medium">
                  you're shielded.
                </h3>
                <p className="mt-2 text-sm font-light text-white/65">
                  Thanks {values.name.split(" ")[0] || "there"} — a security
                  engineer will reach out at {values.email} within one business
                  day with your workspace link.
                </p>
                <Button
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", company: "" })
                  }}
                  variant="outline"
                  className="mt-6 cursor-pointer rounded-full border-white/15 bg-white/5 hover:bg-white/10 hover:text-white"
                >
                  Send another request
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="gn-name" className="text-white/70">
                    Name
                  </Label>
                  <Input
                    id="gn-name"
                    value={values.name}
                    onChange={(e) => update("name", e.target.value)}
                    aria-invalid={!!errors.name}
                    placeholder="Alex Chen"
                    className="bg-white/5"
                  />
                  {errors.name ? (
                    <p className="text-xs text-destructive">{errors.name}</p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gn-email" className="text-white/70">
                    Work email
                  </Label>
                  <Input
                    id="gn-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => update("email", e.target.value)}
                    aria-invalid={!!errors.email}
                    placeholder="alex@company.com"
                    className="bg-white/5"
                  />
                  {errors.email ? (
                    <p className="text-xs text-destructive">{errors.email}</p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gn-company" className="text-white/70">
                    Company
                  </Label>
                  <Input
                    id="gn-company"
                    value={values.company}
                    onChange={(e) => update("company", e.target.value)}
                    aria-invalid={!!errors.company}
                    placeholder="Acme Inc."
                    className="bg-white/5"
                  />
                  {errors.company ? (
                    <p className="text-xs text-destructive">{errors.company}</p>
                  ) : null}
                </div>

                <Button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-white text-black hover:bg-neutral-200"
                >
                  request access
                  <ArrowRight />
                </Button>
                <p className="text-center text-xs text-white/45">
                  No card required · We never share your email
                </p>
              </form>
            )}
          </div>
        </div>
      </FadeUp>
    </section>
  )
}

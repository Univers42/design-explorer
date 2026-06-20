import { useState, type FormEvent } from "react"
import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FadeUp } from "@/components/FadeUp"

type Errors = { name?: string; email?: string }

export function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})

  function validate(form: HTMLFormElement): Errors {
    const data = new FormData(form)
    const name = String(data.get("name") || "").trim()
    const email = String(data.get("email") || "").trim()
    const next: Errors = {}
    if (name.length < 2) next.name = "Please enter your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Enter a valid work email."
    return next
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next = validate(e.currentTarget)
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <section id="start" className="scroll-mt-24 px-5 py-24">
      <FadeUp className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-card p-8 md:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full opacity-40 blur-3xl [background:radial-gradient(circle,hsl(262_83%_58%/0.7),transparent_70%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full opacity-30 blur-3xl [background:radial-gradient(circle,hsl(212_70%_50%/0.6),transparent_70%)]"
          />

          <div className="relative grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-display text-4xl font-semibold tracking-tight md:text-5xl">
                Schedule a <span className="hero-gradient-text">consult</span>
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                See Grow build a live, ranked pipeline for one of your open
                roles. 30 minutes, no slides — just your hiring, faster.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-foreground/70">
                {[
                  "Live pipeline for a real role",
                  "ROI estimate for your team",
                  "Security & compliance walkthrough",
                ].map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <Check className="size-4 text-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            {sent ? (
              <div className="rounded-2xl border border-primary/30 bg-white/5 p-8">
                <div className="grid size-12 place-items-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-6" />
                </div>
                <h3 className="mt-4 text-2xl font-semibold">You're booked</h3>
                <p className="mt-2 text-muted-foreground">
                  Thanks — our team will reach out within one business day to
                  confirm a time.
                </p>
                <Button
                  onClick={() => {
                    setSent(false)
                    setErrors({})
                  }}
                  variant="heroSecondary"
                  className="mt-6"
                >
                  Book another
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="grow-name" className="text-foreground/70">
                    Name
                  </Label>
                  <Input
                    id="grow-name"
                    name="name"
                    placeholder="Alex Chen"
                    aria-invalid={!!errors.name}
                    autoComplete="name"
                  />
                  {errors.name && (
                    <p className="text-xs text-destructive">{errors.name}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="grow-email" className="text-foreground/70">
                    Work email
                  </Label>
                  <Input
                    id="grow-email"
                    name="email"
                    type="email"
                    placeholder="alex@company.com"
                    aria-invalid={!!errors.email}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive">{errors.email}</p>
                  )}
                </div>
                <Button type="submit" variant="hero" className="w-full">
                  Schedule a Consult
                  <ArrowRight />
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  No card required · 30-minute call
                </p>
              </form>
            )}
          </div>
        </div>
      </FadeUp>
    </section>
  )
}

import { useState, type FormEvent } from "react"
import { CheckCircle2, ArrowRight, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; property?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", property: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle")

  function validate(): Errors {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name"
    if (!values.email.trim()) e.email = "We need an email to reach you"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email doesn't look right"
    if (!values.property.trim()) e.property = "What are you booking?"
    return e
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    setStatus("loading")
    window.setTimeout(() => setStatus("done"), 900)
  }

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="bento grid gap-0 overflow-hidden lg:grid-cols-2">
          {/* left accent panel — a bento box within a bento box */}
          <div className="relative bento-accent p-8 sm:p-10">
            <div className="tile-grid" />
            <span className="relative mono-label text-[11px] text-white/80">
              // start free
            </span>
            <h2 className="relative mt-3 font-serif text-4xl leading-[1.05] text-white sm:text-5xl">
              Book a free demo of Datacore
            </h2>
            <p className="relative mt-4 max-w-sm font-body text-white/85">
              See your own calendar, payments and reminders laid out in the
              bento dashboard. 15 minutes, no card, no pressure.
            </p>
            <ul className="relative mt-8 flex flex-col gap-3">
              {[
                "Live walk-through of your workflow",
                "Migrate a sample of your bookings",
                "Pricing tailored to your volume",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-white/90">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span className="font-body text-sm">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* right form panel */}
          <div className="bg-card p-8 sm:p-10">
            {status === "done" ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-mint/15 text-mint">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="mt-5 font-serif text-3xl">You're booked in!</h3>
                <p className="mt-2 max-w-xs font-body text-muted-foreground">
                  Thanks {values.name.split(" ")[0] || "there"} — we'll email{" "}
                  <span className="text-foreground">{values.email}</span> with
                  your demo slot within the hour.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setValues({ name: "", email: "", property: "" })
                    setStatus("idle")
                  }}
                  className="mt-6 rounded-[14px] border border-border-strong bg-white/5 px-5 py-2.5 font-cabin text-sm font-semibold transition-colors hover:bg-white/10 cursor-pointer"
                >
                  Book another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name" className="font-sans text-foreground">
                    Full name
                  </Label>
                  <Input
                    id="name"
                    value={values.name}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, name: e.target.value }))
                    }
                    placeholder="Alex Rivera"
                    aria-invalid={!!errors.name}
                    className="h-11 rounded-xl border-input bg-background text-foreground placeholder:text-muted-foreground"
                  />
                  {errors.name && (
                    <span className="font-body text-xs text-destructive">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="email" className="font-sans text-foreground">
                    Work email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, email: e.target.value }))
                    }
                    placeholder="alex@stayhaus.co"
                    aria-invalid={!!errors.email}
                    className="h-11 rounded-xl border-input bg-background text-foreground placeholder:text-muted-foreground"
                  />
                  {errors.email && (
                    <span className="font-body text-xs text-destructive">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="property" className="font-sans text-foreground">
                    What do you book?
                  </Label>
                  <Input
                    id="property"
                    value={values.property}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, property: e.target.value }))
                    }
                    placeholder="Boutique hotel, 24 rooms"
                    aria-invalid={!!errors.property}
                    className="h-11 rounded-xl border-input bg-background text-foreground placeholder:text-muted-foreground"
                  />
                  {errors.property && (
                    <span className="font-body text-xs text-destructive">
                      {errors.property}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className={cn(
                    "mt-1 inline-flex items-center justify-center gap-2 rounded-[14px] bg-primary px-6 py-3.5 font-cabin text-base font-semibold text-primary-foreground shadow-[0_16px_40px_-14px_rgba(123,57,252,0.95)] transition-all hover:bg-primary-soft hover:-translate-y-0.5 disabled:opacity-70 cursor-pointer"
                  )}
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Booking…
                    </>
                  ) : (
                    <>
                      Book a free demo
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
                <p className="text-center font-body text-xs text-muted-foreground">
                  No spam. We'll only email about your demo.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

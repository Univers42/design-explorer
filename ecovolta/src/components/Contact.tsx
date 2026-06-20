import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { CheckCircle2, Leaf, Send } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Please tell us your name."
    if (!values.email.trim()) e.email = "An email lets us reach you."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email doesn't look quite right."
    if (values.message.trim().length < 10)
      e.message = "A sentence or two about your site helps us prepare."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
      setValues({ name: "", email: "", message: "" })
    }
  }

  return (
    <section id="contact" className="relative bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:px-8 lg:grid-cols-2 lg:items-center">
        {/* Copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-foreground">
            <Leaf className="h-3.5 w-3.5" />
            Start your survey
          </span>
          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight text-bark tracking-tight-custom md:text-4xl lg:text-5xl">
            Let's read your land together
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            Tell us about your home or site and we'll arrange a hands-on survey.
            No pressure, no jargon — just a clear picture of the clean power
            waiting in your roof, drive and wind.
          </p>
          <div className="mt-8 grain radius-leaf relative overflow-hidden border border-border bg-card p-6 shadow-soft">
            <p className="relative z-[2] font-serif text-lg text-bark">
              "They surveyed by hand, designed around our oak trees, and the
              charger fills the van off the roof every morning."
            </p>
            <p className="relative z-[2] mt-3 text-sm text-muted-foreground">
              — Marin K., Homestead customer
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="rounded-xl border border-border bg-card p-7 shadow-leaf md:p-8">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center py-10 text-center"
            >
              <span className="grid h-16 w-16 place-items-center rounded-full bg-secondary text-olive">
                <CheckCircle2 className="h-8 w-8" />
              </span>
              <h3 className="mt-5 font-serif text-2xl font-medium text-bark">
                Thank you — message received
              </h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                A member of our crew will reach out within one working day to
                schedule your site survey.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-6 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-bark transition-colors hover:bg-sand-soft cursor-pointer"
              >
                Send another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={values.name}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, name: e.target.value }))
                  }
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                  className="h-11 rounded-leaf"
                />
                {errors.name && (
                  <p className="text-xs text-destructive">{errors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                  className="h-11 rounded-leaf"
                />
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">About your site</Label>
                <textarea
                  id="message"
                  value={values.message}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, message: e.target.value }))
                  }
                  placeholder="Roof type, EV, rough monthly bill..."
                  rows={4}
                  aria-invalid={!!errors.message}
                  className={cn(
                    "w-full rounded-leaf border border-input bg-white px-3 py-2 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
                    errors.message && "border-destructive ring-destructive/20"
                  )}
                />
                {errors.message && (
                  <p className="text-xs text-destructive">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-olive px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                Book my survey
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { CheckCircle2, Send, Mail, Phone, MapPin } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; company?: string; message?: string }

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Please enter your name"
    if (!form.email.trim()) e.email = "Please enter your email"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email address"
    if (!form.company.trim()) e.company = "Please enter your company"
    if (!form.message.trim()) e.message = "Tell us a little about your goals"
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
      setForm({ name: "", email: "", company: "", message: "" })
    }
  }

  const field = (k: keyof typeof form) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: ev.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  return (
    <section id="contact" className="relative bg-primary py-24 text-white sm:py-32">
      <div className="grid-plane absolute inset-0 opacity-[0.07]" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(55%_100%_at_15%_0%,rgba(31,111,235,0.4),transparent_60%),radial-gradient(50%_100%_at_90%_100%,rgba(21,200,224,0.28),transparent_60%)]"
      />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* left: copy + contact details */}
        <Reveal className="lg:col-span-5">
          <span className="font-akshar text-xs uppercase tracking-[0.18em] text-[var(--color-accent-2)]">
            Get in touch
          </span>
          <h2 className="mt-3 font-akshar text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl lg:text-5xl">
            Start your journey
          </h2>
          <p className="mt-4 max-w-md text-lg text-white/70">
            Tell us where you're headed and a strategy lead will map the layers to
            get you there. We reply within one business day.
          </p>

          <div className="mt-10 space-y-4">
            {[
              { icon: Mail, label: "hello@nexus.it" },
              { icon: Phone, label: "+1 (415) 555-0142" },
              { icon: MapPin, label: "San Francisco · London · Singapore" },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/5 backdrop-blur-sm elev-2">
                  <c.icon className="size-4 text-[var(--color-accent-2)]" />
                </span>
                <span className="text-sm text-white/80">{c.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* right: the floating form plane */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-2xl border border-white/15 bg-white p-6 text-foreground elev-4 sm:p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <span className="grid size-16 place-items-center rounded-2xl bg-success/10 text-success elev-2">
                    <CheckCircle2 className="size-8" />
                  </span>
                  <h3 className="mt-5 font-akshar text-2xl font-medium text-foreground">
                    Message received
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    Thanks for reaching out. A NEXUS strategy lead will be in touch
                    within one business day.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 rounded-xl bg-primary px-5 py-2.5 font-akshar text-sm uppercase tracking-[0.06em] text-white transition-all hover:-translate-y-0.5 hover:elev-3"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      id="name"
                      label="Full name"
                      placeholder="Jordan Lee"
                      value={form.name}
                      onChange={field("name")}
                      error={errors.name}
                    />
                    <Field
                      id="company"
                      label="Company"
                      placeholder="Acme Corp"
                      value={form.company}
                      onChange={field("company")}
                      error={errors.company}
                    />
                  </div>
                  <Field
                    id="email"
                    label="Work email"
                    type="email"
                    placeholder="jordan@acme.com"
                    value={form.email}
                    onChange={field("email")}
                    error={errors.email}
                  />
                  <div>
                    <Label htmlFor="message" className="mb-1.5 text-foreground">
                      How can we help?
                    </Label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={field("message")}
                      placeholder="We're modernizing our platform and need a partner to..."
                      className={cn(
                        "w-full resize-none rounded-md border bg-white px-3 py-2 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/40",
                        errors.message
                          ? "border-destructive focus-visible:border-destructive"
                          : "border-input focus-visible:border-ring"
                      )}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-destructive">{errors.message}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-akshar text-sm uppercase tracking-[0.08em] text-white transition-all hover:-translate-y-0.5 hover:elev-4"
                  >
                    Send message
                    <Send className="size-4" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  error,
  ...props
}: React.ComponentProps<typeof Input> & { label: string; error?: string }) {
  return (
    <div>
      <Label htmlFor={id} className="mb-1.5 text-foreground">
        {label}
      </Label>
      <Input
        id={id}
        aria-invalid={!!error}
        className={cn(error && "border-destructive focus-visible:border-destructive")}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  )
}

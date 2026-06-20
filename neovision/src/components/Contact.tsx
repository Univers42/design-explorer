import { useState } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { motion } from "motion/react"
import { FadeUp } from "@/components/FadeUp"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(v: typeof values): Errors {
    const e: Errors = {}
    if (!v.name.trim()) e.name = "Please enter your name."
    if (!v.email.trim()) e.email = "Please enter your email."
    else if (!emailRe.test(v.email)) e.email = "Enter a valid email address."
    if (!v.message.trim()) e.message = "Tell us what you want to build."
    return e
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  function update(field: keyof typeof values, val: string) {
    setValues((p) => ({ ...p, [field]: val }))
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }))
  }

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-5 py-24 md:px-12 md:py-32">
      <div className="grid items-center gap-12 overflow-hidden rounded-[2rem] border border-white/10 bg-card/40 p-8 md:grid-cols-2 md:p-12 lg:p-16">
        <FadeUp>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-gold">
            <span className="size-1.5 rounded-full bg-gold" />
            Get in touch
          </span>
          <h2 className="mt-4 font-display text-3xl font-light leading-tight tracking-tight text-foreground md:text-5xl">
            Build the next <span className="text-gradient">reality</span> with us.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
            Request early access to Vision Studio, or talk to our solutions team about
            deploying NeoVision at scale. We reply within one business day.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span>hello@neovision.io</span>
            <span>San Francisco · Berlin · Tokyo</span>
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center justify-center rounded-2xl border border-gold/30 bg-gold/5 p-10 text-center"
              role="status"
              aria-live="polite"
            >
              <CheckCircle2 className="size-12 text-gold" />
              <h3 className="mt-4 font-display text-xl font-medium text-foreground">
                You're on the list.
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Thanks, {values.name.split(" ")[0] || "friend"} — we'll reach out at{" "}
                {values.email} soon.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false)
                  setValues({ name: "", email: "", message: "" })
                }}
                className="mt-6 cursor-pointer rounded-full border border-input px-5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                Send another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={values.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Ada Lovelace"
                  aria-invalid={!!errors.name}
                  className="h-11 bg-white/[0.03]"
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="ada@studio.com"
                  aria-invalid={!!errors.email}
                  className="h-11 bg-white/[0.03]"
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message">What do you want to build?</Label>
                <textarea
                  id="message"
                  value={values.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="We're prototyping an immersive showroom…"
                  rows={4}
                  aria-invalid={!!errors.message}
                  className={cn(
                    "w-full resize-none rounded-md border border-input bg-white/[0.03] px-3 py-2.5 text-sm outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40",
                    errors.message && "border-destructive"
                  )}
                />
                {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
              </div>
              <button
                type="submit"
                className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                Request early access
                <Send className="size-4" />
              </button>
            </form>
          )}
        </FadeUp>
      </div>
    </section>
  )
}

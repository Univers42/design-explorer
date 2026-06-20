import { useState, type FormEvent } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; idea?: string }

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", idea: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name."
    if (!values.email.trim()) e.email = "We need an email to reach you."
    else if (!emailRe.test(values.email)) e.email = "That email looks off."
    if (!values.idea.trim()) e.idea = "Describe the site you want to build."
    return e
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
    }
  }

  function field(key: keyof typeof values) {
    return (v: string) => {
      setValues((s) => ({ ...s, [key]: v }))
      if (errors[key]) setErrors((s) => ({ ...s, [key]: undefined }))
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-2 py-24 sm:py-32">
      {/* RGB glow blobs */}
      <div className="pointer-events-none absolute left-[10%] top-[10%] h-72 w-72 rounded-full bg-chan-r/15 blur-[120px] mix-blend-screen" />
      <div className="pointer-events-none absolute bottom-[8%] right-[12%] h-72 w-72 rounded-full bg-chan-b/20 blur-[120px] mix-blend-screen" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
        <FadeUp>
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-cyan">
            // start building
          </span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-white sm:text-6xl">
            <span className="glitch rgb-split-strong" data-text="Twist your">
              Twist your
            </span>
            <br />
            first site
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/60">
            Drop your idea below and we'll spin up a live, SEO-ready draft. No
            credit card, no setup — just a prompt and a few seconds.
          </p>
          <ul className="mt-8 space-y-3 font-mono text-sm text-white/50">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-chan-r" /> First draft in seconds
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-chan-g" /> Export clean React + Tailwind
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-chan-b" /> Cancel any time, code stays yours
            </li>
          </ul>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="rgb-frame rounded-3xl p-8">
            {sent ? (
              <div
                className="flex flex-col items-center justify-center py-12 text-center"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 className="size-14 text-chan-g" />
                <h3 className="mt-5 font-display text-3xl text-white">
                  <span className="rgb-split">You're in</span>
                </h3>
                <p className="mt-3 max-w-xs text-white/60">
                  Thanks, {values.name.split(" ")[0] || "friend"}. We'll email
                  your first generated draft shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", idea: "" })
                  }}
                  className="glitch-hover mt-6 cursor-pointer font-mono text-sm uppercase tracking-widest text-cyan"
                >
                  Submit another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-white/80">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={values.name}
                    onChange={(e) => field("name")(e.target.value)}
                    placeholder="Ada Lovelace"
                    aria-invalid={!!errors.name}
                    className={cn(
                      "h-11 rounded-xl border-white/15 bg-black/50 text-white placeholder:text-white/30 focus-visible:ring-cyan/40",
                      errors.name && "border-chan-r"
                    )}
                  />
                  {errors.name && (
                    <p className="font-mono text-xs text-chan-r">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white/80">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => field("email")(e.target.value)}
                    placeholder="ada@studio.dev"
                    aria-invalid={!!errors.email}
                    className={cn(
                      "h-11 rounded-xl border-white/15 bg-black/50 text-white placeholder:text-white/30 focus-visible:ring-cyan/40",
                      errors.email && "border-chan-r"
                    )}
                  />
                  {errors.email && (
                    <p className="font-mono text-xs text-chan-r">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="idea" className="text-white/80">
                    What do you want to build?
                  </Label>
                  <textarea
                    id="idea"
                    rows={3}
                    value={values.idea}
                    onChange={(e) => field("idea")(e.target.value)}
                    placeholder="A bold portfolio for a music producer with a chromatic, glitchy hero…"
                    aria-invalid={!!errors.idea}
                    className={cn(
                      "w-full resize-none rounded-xl border border-white/15 bg-black/50 px-3 py-2.5 text-sm text-white outline-none transition-[box-shadow] placeholder:text-white/30 focus-visible:ring-[3px] focus-visible:ring-cyan/40",
                      errors.idea && "border-chan-r"
                    )}
                  />
                  {errors.idea && (
                    <p className="font-mono text-xs text-chan-r">{errors.idea}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white py-3.5 text-base font-semibold text-black transition-all hover:scale-[1.02] hover:shadow-[0_0_28px_rgba(0,229,255,0.45)]"
                >
                  Generate my site
                  <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

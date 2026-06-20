import { useState, type FormEvent } from "react"
import { Check, Send } from "lucide-react"
import { useReveal } from "@/lib/useReveal"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const ref = useReveal<HTMLDivElement>()
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "We need a name for the print."
    if (!values.email.trim()) e.email = "An address to develop to, please."
    else if (!EMAIL_RE.test(values.email)) e.email = "That email looks out of focus."
    if (values.message.trim().length < 8) e.message = "Tell us a little more (8+ chars)."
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

  const field =
    "w-full rounded-sm border-2 border-ink/25 bg-cream/60 px-4 py-3 font-body text-ink placeholder:text-ink-soft/60 outline-none transition-colors focus:border-rust focus-visible:border-rust"

  return (
    <section id="contact" className="relative scroll-mt-24 py-20 sm:py-28">
      <div ref={ref} className="reveal mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid items-stretch gap-0 overflow-hidden rounded-sm border border-ink/20 shadow-[0_20px_50px_-24px_rgba(28,18,8,0.6)] md:grid-cols-2">
          {/* left: film-leader panel */}
          <div className="relative flex flex-col justify-between bg-ink p-8 text-cream sm:p-10">
            <div className="sprockets pointer-events-none absolute inset-y-0 right-0 w-4 opacity-25" aria-hidden />
            <div>
              <span className="font-type text-xs uppercase tracking-[0.3em] text-sepia">
                Develop with us
              </span>
              <h2 className="mt-3 font-display text-4xl leading-tight text-cream sm:text-5xl">
                Send your first frame.
              </h2>
              <p className="mt-4 max-w-sm font-body text-cream/70">
                Start using Nexora today. Drop your details and we’ll develop a
                personal walkthrough — exposed, fixed, and ready in minutes.
              </p>
            </div>
            <ul className="mt-8 space-y-2 font-type text-[11px] uppercase tracking-[0.2em] text-cream/60">
              <li>· No card required</li>
              <li>· 50 cited questions, free</li>
              <li>· Cancel any time</li>
            </ul>
          </div>

          {/* right: the form / success */}
          <div className="bg-[#fbf4e3] p-8 sm:p-10">
            {sent ? (
              <div className="flex h-full min-h-[20rem] flex-col items-center justify-center text-center">
                <span className="develop grid h-16 w-16 place-items-center rounded-full bg-teal text-cream shadow-[var(--shadow-stamp)]">
                  <Check className="h-8 w-8" />
                </span>
                <h3 className="mt-6 font-display text-3xl text-ink">In the darkroom.</h3>
                <p className="mt-3 max-w-xs font-body text-ink-soft">
                  Thanks, {values.name.split(" ")[0] || "friend"} — your frame is
                  developing. Watch your inbox at {values.email}.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", message: "" })
                  }}
                  className="stamp-btn mt-7 cursor-pointer rounded-sm bg-ink px-5 py-2.5 font-type text-xs uppercase tracking-[0.18em] text-cream"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div>
                  <label htmlFor="name" className="mb-1.5 block font-type text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                    placeholder="Ansel Adams"
                    aria-invalid={!!errors.name}
                    className={cn(field, errors.name && "border-rust")}
                  />
                  {errors.name && <p className="mt-1.5 font-type text-xs text-rust">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block font-type text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                    placeholder="hello@studio.com"
                    aria-invalid={!!errors.email}
                    className={cn(field, errors.email && "border-rust")}
                  />
                  {errors.email && <p className="mt-1.5 font-type text-xs text-rust">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block font-type text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                    What are you curious about?
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                    placeholder="I want to research…"
                    aria-invalid={!!errors.message}
                    className={cn(field, "resize-none", errors.message && "border-rust")}
                  />
                  {errors.message && <p className="mt-1.5 font-type text-xs text-rust">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="stamp-btn group flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-rust px-6 py-3.5 font-type text-sm uppercase tracking-[0.2em] text-cream"
                >
                  Start Using Nexora
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

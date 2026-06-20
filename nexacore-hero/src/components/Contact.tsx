import { useState, type FormEvent } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", company: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us who's at the controls."
    if (!values.email.trim()) e.email = "We need a line to reach you."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = "That email looks off-spec."
    if (values.message.trim().length < 10) e.message = "A little more detail, please (10+ chars)."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field =
    "w-full rounded-xl border border-black/15 bg-[#efece4] px-4 py-3 text-sm text-foreground placeholder:text-muted/70 outline-none sk-inset transition focus-visible:ring-2 focus-visible:ring-brass"

  return (
    <section id="contact" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <FadeUp className="text-center">
          <span className="grad-brass sk-gloss sk-raised inline-block rounded-full px-4 py-1 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#2a1d09]">
            Contact
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-foreground sk-engrave sm:text-5xl">
            Take the controls
          </h2>
          <p className="mt-4 text-muted">
            Tell us about your estate and an architect will line up a demo on the deck.
          </p>
        </FadeUp>

        <FadeUp delay={0.05} className="mt-12">
          <div className="tex-brushed tex-noise sk-raised sk-gloss rounded-[1.8rem] border border-black/12 p-6 sm:p-8">
            {sent ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center" role="status">
                <span className="grad-brass sk-gloss sk-key grid size-16 place-items-center rounded-full text-[#2a1d09]">
                  <CheckCircle2 size={30} strokeWidth={2.2} />
                </span>
                <h3 className="font-display text-2xl font-bold text-foreground sk-engrave">
                  Transmission received
                </h3>
                <p className="max-w-sm text-sm text-muted">
                  Thanks, {values.name.split(" ")[0] || "operator"}. Your request is logged on the
                  control plane — an architect will reach out within one business day.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", company: "", message: "" })
                  }}
                  className="grad-steel sk-gloss sk-key mt-2 cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold text-[#2a281f] transition active:translate-y-px active:sk-key-press"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                      Name
                    </label>
                    <input
                      id="name"
                      className={field}
                      placeholder="Ada Lovelace"
                      value={values.name}
                      aria-invalid={!!errors.name}
                      onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                    />
                    {errors.name && <p className="mt-1 text-xs text-copper">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                      Work email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className={field}
                      placeholder="ada@company.com"
                      value={values.email}
                      aria-invalid={!!errors.email}
                      onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                    />
                    {errors.email && <p className="mt-1 text-xs text-copper">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                    Company <span className="font-normal normal-case text-muted/60">(optional)</span>
                  </label>
                  <input
                    id="company"
                    className={field}
                    placeholder="Northwind Industries"
                    value={values.company}
                    onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                    What are you running?
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className={cn(field, "resize-none")}
                    placeholder="Tell us about your fleet, cloud mix, and what you want to fix..."
                    value={values.message}
                    aria-invalid={!!errors.message}
                    onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                  />
                  {errors.message && <p className="mt-1 text-xs text-copper">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="grad-brass sk-gloss sk-key tex-noise group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-bold text-[#2a1d09] transition active:translate-y-px active:sk-key-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                >
                  Request a demo
                  <Send size={15} className="transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

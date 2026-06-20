import { useState } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Reveal } from "./Reveal"
import { Eyebrow } from "./Features"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(v: typeof values): Errors {
    const e: Errors = {}
    if (!v.name.trim()) e.name = "Tell us your name."
    if (!v.email.trim()) e.email = "We need an email to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "That email looks off."
    if (!v.message.trim()) e.message = "What can we help with?"
    return e
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next = validate(values)
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSent(true)
    }
  }

  const field =
    "neu-inset w-full rounded-2xl bg-transparent px-5 py-3.5 text-sm text-ink placeholder:text-ink-mute focus:outline-none"

  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-10">
      <div className="mx-auto max-w-[760px]">
        <Reveal>
          <div className="neu-raised-lg rounded-[2rem] p-8 sm:p-12">
            <div className="mb-9 text-center">
              <Eyebrow>Let's Connect</Eyebrow>
              <h2 className="mt-4 text-[clamp(26px,3.6vw,38px)] font-medium tracking-[-1px] text-ink">
                Grab a 30-minute chat
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[15px] text-ink-soft">
                Stuck, curious, or ready to ship a softer 404? Drop us a line and we'll map the way
                forward.
              </p>
            </div>

            {sent ? (
              <div className="neu-inset mx-auto flex max-w-md flex-col items-center gap-4 rounded-soft px-6 py-12 text-center">
                <span className="neu-raised grid h-16 w-16 place-items-center rounded-full">
                  <CheckCircle2 className="h-8 w-8 text-violet-deep" />
                </span>
                <h3 className="text-xl font-semibold text-ink">Message received</h3>
                <p className="text-sm text-ink-soft">
                  Thanks, {values.name.split(" ")[0] || "friend"}! We'll be in touch within one
                  business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", message: "" })
                  }}
                  className="neu-raised neu-press mt-2 cursor-pointer rounded-pill px-6 py-2.5 text-sm font-semibold text-ink"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="mx-auto max-w-md space-y-5">
                <Field label="Name" error={errors.name}>
                  <input
                    className={field}
                    placeholder="Ada Lovelace"
                    value={values.name}
                    onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                    aria-invalid={!!errors.name}
                  />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    className={field}
                    placeholder="you@studio.com"
                    value={values.email}
                    onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                    aria-invalid={!!errors.email}
                  />
                </Field>
                <Field label="Message" error={errors.message}>
                  <textarea
                    rows={4}
                    className={`${field} resize-none`}
                    placeholder="Tell us about your site…"
                    value={values.message}
                    onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                    aria-invalid={!!errors.message}
                  />
                </Field>

                <button
                  type="submit"
                  className="neu-accent group flex w-full cursor-pointer items-center justify-center gap-2 rounded-pill px-6 py-3.5 text-sm font-semibold"
                >
                  Send message
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[13px] font-semibold text-ink-soft">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs font-medium text-[#d4574f]">{error}</span>}
    </label>
  )
}

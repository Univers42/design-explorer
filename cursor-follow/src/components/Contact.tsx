import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Required."
    if (!values.email.trim()) e.email = "Required."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "Enter a valid email."
    if (!values.message.trim()) e.message = "Tell us what you're building."
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field =
    "w-full border border-ink bg-paper px-4 py-3 text-base outline-none transition-colors placeholder:text-ink-2 focus:border-signal"

  return (
    <section id="contact" className="border-b border-ink bg-paper-2">
      <div className="swiss-container py-16 md:py-24">
        <div className="swiss-grid">
          <div className="col-span-12 lg:col-span-5">
            <div className="mono-label text-signal mb-4">07 / Contact</div>
            <h2 className="text-4xl md:text-6xl font-extrabold">
              Build with
              <br />
              the cursor.
            </h2>
            <p className="mt-6 max-w-sm text-ink-2 leading-relaxed">
              Tell us about your motion problem. We answer within one business
              day — no bots, no funnels.
            </p>
            <div className="mt-10 grid gap-px border border-ink bg-ink font-mono text-sm">
              <div className="bg-paper p-4">
                <span className="mono-label text-ink-2">EMAIL</span>
                <div className="mt-1 font-semibold">hello@cursorfollow.dev</div>
              </div>
              <div className="bg-paper p-4">
                <span className="mono-label text-ink-2">STUDIO</span>
                <div className="mt-1 font-semibold">Zürich · Remote</div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7 mt-10 lg:mt-0">
            {sent ? (
              <div className="flex h-full flex-col justify-center border border-ink bg-paper p-10">
                <div className="grid size-12 place-items-center bg-signal text-white">
                  <Check className="size-6" />
                </div>
                <h3 className="mt-6 text-3xl font-extrabold">Message sent.</h3>
                <p className="mt-3 text-ink-2 leading-relaxed">
                  Thanks, {values.name.split(" ")[0] || "there"}. We logged your
                  request and will reply to {values.email} shortly.
                </p>
                <button
                  type="button"
                  className="btn-ink mt-8 w-fit"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", message: "" })
                  }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="border border-ink bg-paper p-6 md:p-8"
              >
                <div className="grid gap-6">
                  <div>
                    <label htmlFor="name" className="mono-label block mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={values.name}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, name: e.target.value }))
                      }
                      className={cn(field, errors.name && "border-signal")}
                      placeholder="Max Bill"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p className="mt-1.5 mono-label text-signal">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="mono-label block mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={values.email}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, email: e.target.value }))
                      }
                      className={cn(field, errors.email && "border-signal")}
                      placeholder="you@studio.com"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p className="mt-1.5 mono-label text-signal">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="mono-label block mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, message: e.target.value }))
                      }
                      className={cn(field, "resize-none", errors.message && "border-signal")}
                      placeholder="We want to scrub a product reel with the cursor…"
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p className="mt-1.5 mono-label text-signal">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button type="submit" className="btn-signal justify-center">
                    Send message
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

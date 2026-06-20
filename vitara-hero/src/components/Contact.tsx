import { useState, type FormEvent } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Please tell us your name."
    if (!form.email.trim()) e.email = "An email is required."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "That email doesn't look right."
    if (!form.message.trim()) e.message = "Add a short message."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
      setForm({ name: "", email: "", message: "" })
    }
  }

  const field =
    "soft-inset w-full rounded-2xl px-4 py-3.5 text-[15px] text-ink outline-none transition-soft placeholder:text-ink-mute focus-visible:outline-none"

  return (
    <section id="contact" className="px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-soft-blue">
              Get started
            </p>
            <h2 className="font-serif text-3xl font-bold leading-[1.05] text-ink md:text-5xl">
              Talk to a care intelligence specialist
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              Tell us where you are today — we'll show you what proactive care
              could look like.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="soft-raised rounded-[2rem] p-7 md:p-10">
            {sent ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <span className="grid size-16 place-items-center rounded-full soft-raised-sm">
                  <CheckCircle2 className="size-8 text-soft-green" strokeWidth={2} />
                </span>
                <h3 className="font-serif text-2xl font-bold text-ink">
                  Thank you — message received.
                </h3>
                <p className="max-w-sm text-ink-soft">
                  A Vitara specialist will reach out within one business day with
                  your personalized next steps.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="soft-raised-sm soft-press mt-2 cursor-pointer rounded-2xl px-6 py-3 text-sm font-semibold text-ink transition-soft hover:brightness-105"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-2 block text-sm font-semibold text-ink-soft">
                      Name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jordan Avery"
                      aria-invalid={!!errors.name}
                      className={field}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-sm font-medium text-soft-pink">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-2 block text-sm font-semibold text-ink-soft">
                      Email
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      aria-invalid={!!errors.email}
                      className={field}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-sm font-medium text-soft-pink">{errors.email}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="c-msg" className="mb-2 block text-sm font-semibold text-ink-soft">
                    What would you like to improve?
                  </label>
                  <textarea
                    id="c-msg"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="I'd love help building a preventive plan around my recent labs…"
                    rows={4}
                    aria-invalid={!!errors.message}
                    className={cn(field, "resize-none")}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-sm font-medium text-soft-pink">{errors.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="soft-press inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl py-4 text-sm font-semibold text-white transition-soft hover:brightness-110"
                  style={{ background: "linear-gradient(145deg,#4f86c6,#3f6fae)" }}
                >
                  <Send className="size-4" strokeWidth={2.25} />
                  Request my insight session
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

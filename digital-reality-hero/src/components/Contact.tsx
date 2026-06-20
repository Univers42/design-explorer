import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Check, Send } from "lucide-react"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name."
    if (!values.email.trim()) e.email = "We need an email to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks off."
    if (values.message.trim().length < 8)
      e.message = "A few more words, please (8+)."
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

  const field =
    "input-soft mt-2 px-4 py-3 text-base text-ink placeholder:text-ink-muted"

  return (
    <section id="contact" className="px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div
          className="soft-raised-lg grid gap-10 overflow-hidden p-8 sm:p-12 lg:grid-cols-2 lg:gap-14"
          style={{ borderRadius: "2.25rem" }}
        >
          <div>
            <span className="soft-chip inline-flex px-4 py-2 text-sm font-semibold text-ink-soft">
              Send a message
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Let's bring your <span className="text-grad">vision to life.</span>
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              From nothing to everything. Tell us what you're dreaming up and
              we'll sculpt the first soft scene with you — usually within a day.
            </p>
            <div className="mt-8 space-y-3">
              {["No hard sell, ever", "Reply within 24h", "Soft from the first pixel"].map((t) => (
                <div key={t} className="flex items-center gap-3 text-ink-soft">
                  <span
                    className="grid size-6 place-items-center rounded-full text-white"
                    style={{ background: "#34c79a", boxShadow: "2px 2px 5px rgba(52,199,154,0.4)" }}
                  >
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </div>
              ))}
            </div>
          </div>

          <div className="soft-raised p-6 sm:p-7" style={{ borderRadius: "1.5rem" }}>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex h-full min-h-[320px] flex-col items-center justify-center text-center"
                >
                  <span
                    className="grid size-16 place-items-center rounded-3xl text-white"
                    style={{
                      background: "linear-gradient(145deg,#34c79a,#1fae84)",
                      boxShadow: "6px 6px 14px rgba(52,199,154,0.4), -5px -5px 12px rgba(255,255,255,0.9), inset 0 1px 0 rgba(255,255,255,0.5)",
                    }}
                  >
                    <Check className="size-8" strokeWidth={3} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-extrabold text-ink">
                    Message sent.
                  </h3>
                  <p className="mt-2 max-w-xs text-ink-soft">
                    Thanks — your idea just landed softly in our inbox. We'll be in
                    touch shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="btn-soft btn-ghost mt-6 px-6 py-3 text-sm"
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
                  <div>
                    <label htmlFor="name" className="text-sm font-semibold text-ink">
                      Your name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={values.name}
                      onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                      placeholder="Ada Lovelace"
                      aria-invalid={!!errors.name}
                      className={field}
                    />
                    {errors.name && <p className="mt-1.5 text-sm font-medium" style={{ color: "#d6396b" }}>{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-semibold text-ink">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                      placeholder="ada@studio.com"
                      aria-invalid={!!errors.email}
                      className={field}
                    />
                    {errors.email && <p className="mt-1.5 text-sm font-medium" style={{ color: "#d6396b" }}>{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="message" className="text-sm font-semibold text-ink">
                      What are you building?
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                      placeholder="A soft, immersive landing for our new launch…"
                      aria-invalid={!!errors.message}
                      className={`${field} resize-none`}
                    />
                    {errors.message && <p className="mt-1.5 text-sm font-medium" style={{ color: "#d6396b" }}>{errors.message}</p>}
                  </div>
                  <button type="submit" className="btn-soft btn-primary w-full px-6 py-3.5 text-base">
                    Send a message
                    <Send className="size-4" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

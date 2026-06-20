import { useState, type FormEvent } from "react"
import { ArrowRight, Check } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { Reveal } from "./Reveal"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Tell us your name."
    if (!form.email.trim()) e.email = "An email is required."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "That email looks off."
    if (!form.message.trim()) e.message = "Say something."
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
    "w-full bg-transparent border-b-2 border-white/40 py-4 font-body text-lg text-white placeholder:text-white/40 outline-none focus:border-white transition-colors"

  return (
    <section id="contact" className="inverted border-y-4 border-black">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
        <Reveal className="md:col-span-5">
          <span className="label text-white/50">[ 05 — Talk to us ]</span>
          <h2 className="mt-6 font-display text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">
            Begin in
            <br />
            <em className="font-normal italic">silence.</em>
          </h2>
          <p className="mt-6 max-w-md font-body text-lg leading-relaxed text-white/70">
            Tell us what you are building. We will get back to you within one
            business day — no sales sequence, no noise.
          </p>
        </Reveal>

        <div className="md:col-span-7">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex h-full min-h-[18rem] flex-col items-start justify-center border-2 border-white p-10"
              >
                <span className="flex size-14 items-center justify-center border-2 border-white">
                  <Check className="size-7" strokeWidth={2.5} />
                </span>
                <h3 className="mt-6 font-display text-3xl font-bold tracking-tight">
                  Message received.
                </h3>
                <p className="mt-3 font-body text-base text-white/70">
                  A human will reply within one business day. Thank you for the
                  signal.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="label mt-8 border-2 border-white px-6 py-3 cursor-pointer transition-none hover:bg-white hover:text-black"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={onSubmit}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-8"
              >
                <div>
                  <label htmlFor="name" className="label text-white/60">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Jane Cooper"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={field}
                  />
                  {errors.name && (
                    <p className="mt-2 font-mono text-xs text-white/60">
                      ✕ {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="label text-white/60">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="jane@studio.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={field}
                  />
                  {errors.email && (
                    <p className="mt-2 font-mono text-xs text-white/60">
                      ✕ {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="label text-white/60">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="We are building…"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className={`${field} resize-none`}
                  />
                  {errors.message && (
                    <p className="mt-2 font-mono text-xs text-white/60">
                      ✕ {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="label group inline-flex w-full items-center justify-center gap-3 border-2 border-white bg-white px-8 py-4 text-black cursor-pointer transition-none hover:bg-transparent hover:text-white sm:w-auto"
                >
                  Send message
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

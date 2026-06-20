import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { CheckCircle2, ShieldCheck } from "lucide-react"
import { Reveal } from "./Reveal"

const spring = { type: "spring" as const, stiffness: 280, damping: 18 }

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "tell us your name"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "enter a valid email"
    if (form.message.trim().length < 8)
      e.message = "a little more detail, please"
    return e
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
      setForm({ name: "", email: "", message: "" })
    }
  }

  const field =
    "jelly tactile w-full rounded-2xl bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:ring-2 focus:ring-[#87ceeb]"

  return (
    <section id="contact" className="relative px-5 py-28 md:px-10">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="clay gloss relative overflow-hidden rounded-[2.5rem] p-8 md:p-14">
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#8ef0c8]/15 blur-3xl animate-float" />

            <div className="relative grid gap-12 lg:grid-cols-2">
              <div>
                <span className="jelly inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-white/70">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  talk to security
                </span>
                <h2 className="hero-title mt-5 text-4xl font-medium text-white md:text-5xl">
                  lock it down today
                </h2>
                <p className="mt-4 max-w-md text-white/60">
                  book a hands-on demo. we will map your stack and show your
                  data wrapped in securify within the call.
                </p>
                <div className="mt-8 space-y-3">
                  {[
                    "no card, no commitment",
                    "live in under 10 minutes",
                    "your data never leaves your region",
                  ].map((t) => (
                    <div
                      key={t}
                      className="flex items-center gap-2 text-sm text-white/70"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#8ef0c8]" />
                      {t}
                    </div>
                  ))}
                </div>
              </div>

              <div className="clay clay-press rounded-[1.75rem] p-6 md:p-7">
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={spring}
                      className="flex h-full flex-col items-center justify-center py-10 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ ...spring, delay: 0.05 }}
                        className="gloss mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#8ef0c8]"
                      >
                        <CheckCircle2 className="h-9 w-9 text-black" />
                      </motion.div>
                      <h3 className="text-xl font-medium text-white">
                        request received
                      </h3>
                      <p className="mt-2 text-sm text-white/60">
                        our team will reach out within one business day.
                      </p>
                      <motion.button
                        whileTap={{ scale: 0.93 }}
                        transition={spring}
                        onClick={() => setSent(false)}
                        className="chrome gloss tactile squish mt-6 rounded-full px-6 py-3 text-sm font-medium"
                      >
                        send another
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={submit}
                      noValidate
                      className="space-y-4"
                    >
                      <div>
                        <label htmlFor="name" className="sr-only">
                          name
                        </label>
                        <input
                          id="name"
                          className={field}
                          placeholder="your name"
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          aria-invalid={!!errors.name}
                        />
                        {errors.name && (
                          <p className="mt-1 px-1 text-xs text-[#ff9ecd]">
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="email" className="sr-only">
                          email
                        </label>
                        <input
                          id="email"
                          type="email"
                          className={field}
                          placeholder="work email"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          aria-invalid={!!errors.email}
                        />
                        {errors.email && (
                          <p className="mt-1 px-1 text-xs text-[#ff9ecd]">
                            {errors.email}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="message" className="sr-only">
                          message
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          className={`${field} resize-none`}
                          placeholder="what are you protecting?"
                          value={form.message}
                          onChange={(e) =>
                            setForm({ ...form, message: e.target.value })
                          }
                          aria-invalid={!!errors.message}
                        />
                        {errors.message && (
                          <p className="mt-1 px-1 text-xs text-[#ff9ecd]">
                            {errors.message}
                          </p>
                        )}
                      </div>
                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.94 }}
                        transition={spring}
                        className="chrome gloss tactile squish w-full rounded-2xl px-6 py-3.5 text-sm font-medium"
                      >
                        request a demo
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

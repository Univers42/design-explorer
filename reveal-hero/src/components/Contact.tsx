import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { CheckCircle2, Send } from "lucide-react"

type Errors = { name?: string; email?: string }

export default function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Tell us your name (2+ characters)."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
      setName("")
      setEmail("")
    }
  }

  return (
    <section id="contact" className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <div className="clay clay-xl relative overflow-hidden p-8 sm:p-12">
          <div
            aria-hidden
            className="drift-a absolute -left-12 -top-12 h-48 w-48 rounded-full bg-clay-pink-soft/40 blur-md"
          />
          <div className="relative text-center">
            <span className="clay-soft inline-flex px-4 py-2 text-sm font-bold text-clay-violet">
              Early access
            </span>
            <h2 className="mt-5 text-4xl text-clay-ink sm:text-5xl">
              Reserve your Reveal Hero.
            </h2>
            <p className="mt-3 text-lg font-medium text-clay-muted">
              Drop your details and we'll save a band from the first batch.
            </p>
          </div>

          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
              className="clay-soft mx-auto mt-10 flex max-w-md flex-col items-center gap-3 p-8 text-center"
            >
              <span className="clay-blob flex size-16 items-center justify-center bg-gradient-to-br from-clay-mint to-emerald-600 text-white">
                <CheckCircle2 className="size-8" />
              </span>
              <h3 className="font-display text-2xl font-black text-clay-ink">
                You're on the list!
              </h3>
              <p className="font-medium text-clay-muted">
                We'll reveal your reservation details by email very soon.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="clay-soft mt-2 cursor-pointer px-5 py-2.5 text-sm font-extrabold text-clay-violet"
              >
                Reserve another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mx-auto mt-10 max-w-md space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-extrabold text-clay-ink">
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  aria-invalid={!!errors.name}
                  className="clay-inset w-full rounded-2xl border-0 px-5 py-3.5 text-base font-medium text-clay-ink outline-none placeholder:text-clay-muted/60 focus-visible:ring-4 focus-visible:ring-clay-violet/30"
                />
                {errors.name && (
                  <p className="mt-1.5 text-sm font-semibold text-clay-pink">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-extrabold text-clay-ink">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  aria-invalid={!!errors.email}
                  className="clay-inset w-full rounded-2xl border-0 px-5 py-3.5 text-base font-medium text-clay-ink outline-none placeholder:text-clay-muted/60 focus-visible:ring-4 focus-visible:ring-clay-violet/30"
                />
                {errors.email && (
                  <p className="mt-1.5 text-sm font-semibold text-clay-pink">{errors.email}</p>
                )}
              </div>

              <button
                type="submit"
                className="clay-btn group flex w-full cursor-pointer items-center justify-center gap-2 px-6 py-4 text-base font-extrabold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-clay-violet/40"
              >
                Reserve my band
                <Send className="size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

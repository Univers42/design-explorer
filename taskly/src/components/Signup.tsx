import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, Check, Mail, User } from "lucide-react"
import { Reveal } from "./Reveal"

type Errors = { name?: string; email?: string }

export function Signup() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Please tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      e.email = "Enter a valid email address."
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
    <section id="signup" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="nm-raised-lg relative overflow-hidden rounded-[36px] p-8 sm:p-12">
            {/* soft accent glow */}
            <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-accent/10 blur-3xl" />

            <div className="relative grid items-center gap-10 md:grid-cols-2">
              <div>
                <h2 className="text-[clamp(1.9rem,4vw,2.6rem)] font-extrabold leading-tight text-ink">
                  Start working smarter today
                </h2>
                <p className="mt-4 text-[16px] font-medium leading-relaxed text-ink-soft">
                  Create your free Taskly workspace in seconds. No credit card,
                  no clutter — just a calm place to get things done.
                </p>
                <ul className="mt-6 flex flex-col gap-2.5">
                  {["Free Solo plan forever", "Set up in under a minute", "Cancel anytime"].map(
                    (t) => (
                      <li key={t} className="flex items-center gap-2.5">
                        <span className="nm-disc grid size-6 place-items-center rounded-full">
                          <Check className="size-3.5 text-mint" strokeWidth={3.5} />
                        </span>
                        <span className="text-[14px] font-semibold text-ink-soft">{t}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              {/* form / success */}
              <div className="nm-inset rounded-[28px] p-6">
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center py-8 text-center"
                    >
                      <span className="nm-raised grid size-16 place-items-center rounded-full">
                        <Check className="size-8 text-mint" strokeWidth={3} />
                      </span>
                      <h3 className="mt-5 text-[20px] font-extrabold text-ink">
                        You're on the list!
                      </h3>
                      <p className="mt-2 text-[14px] font-medium text-ink-soft">
                        Check your inbox — your soft new workspace is on its way.
                      </p>
                      <button
                        onClick={() => setSent(false)}
                        className="nm-press mt-6 cursor-pointer rounded-[14px] px-5 py-2.5 text-[13px] font-bold text-ink"
                      >
                        Add another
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
                      className="flex flex-col gap-4"
                    >
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-1.5 block text-[12px] font-bold uppercase tracking-wide text-ink-faint"
                        >
                          Name
                        </label>
                        <div className="nm-inset-sm flex items-center gap-2.5 rounded-[14px] px-4 py-3">
                          <User className="size-4 shrink-0 text-ink-faint" />
                          <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ada Lovelace"
                            aria-invalid={!!errors.name}
                            className="w-full bg-transparent text-[15px] font-semibold text-ink outline-none placeholder:text-ink-faint/60"
                          />
                        </div>
                        {errors.name && (
                          <p className="mt-1.5 text-[12px] font-semibold text-amber">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-[12px] font-bold uppercase tracking-wide text-ink-faint"
                        >
                          Email
                        </label>
                        <div className="nm-inset-sm flex items-center gap-2.5 rounded-[14px] px-4 py-3">
                          <Mail className="size-4 shrink-0 text-ink-faint" />
                          <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@team.com"
                            aria-invalid={!!errors.email}
                            className="w-full bg-transparent text-[15px] font-semibold text-ink outline-none placeholder:text-ink-faint/60"
                          />
                        </div>
                        {errors.email && (
                          <p className="mt-1.5 text-[12px] font-semibold text-amber">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="nm-accent group mt-1 flex cursor-pointer items-center justify-center gap-2 rounded-[16px] py-3.5 text-[15px] font-bold"
                      >
                        Create free workspace
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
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

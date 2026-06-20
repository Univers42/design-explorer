import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { Check, AlertCircle, Mail } from "lucide-react"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export default function Letters() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Please tell us who's writing."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      e.email = "A valid email keeps you on the list."
    if (message.trim().length < 8) e.message = "A line or two, at least."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const fieldBase =
    "w-full border-2 bg-paper px-4 py-3 font-sans text-ink placeholder:text-ink-faint/70 outline-none transition-colors focus:border-vermillion"

  return (
    <section id="letters" className="py-20 lg:py-28">
      <div className="mx-auto w-[92%] max-w-[1100px]">
        <div className="rule-heavy flex items-baseline justify-between gap-4 pt-4">
          <span className="label-mono text-vermillion">Section E · Letters</span>
          <span className="label-mono text-ink-faint">Reply coupon</span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial intro */}
          <div className="lg:col-span-5">
            <h2
              className="font-serif tracking-[-0.025em] text-ink text-balance"
              style={{ fontWeight: 600, fontSize: "clamp(2rem, 5vw, 3.4rem)", lineHeight: 1.02 }}
            >
              Write to the editor.
            </h2>
            <p className="dropcap mt-6 font-sans text-[1.05rem] leading-[1.7] text-ink-soft">
              Subscribe to The Dispatch and we'll send the full feature grid to
              your desk each issue. Tell us what you'd file first — we read every
              letter.
            </p>
            <div className="mt-8 flex items-center gap-3 border-t border-rule pt-6">
              <Mail className="size-5 text-vermillion" />
              <span className="label-mono text-ink-faint">letters@thedispatch.press</span>
            </div>
          </div>

          {/* Coupon / form */}
          <div className="lg:col-span-7">
            <div className="border-[3px] border-ink bg-card p-7 md:p-9">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-start gap-4 py-6"
                  role="status"
                  aria-live="polite"
                >
                  <span className="grid size-12 place-items-center border-2 border-ink bg-ink text-paper">
                    <Check className="size-6" />
                  </span>
                  <h3 className="font-serif text-3xl text-ink" style={{ fontWeight: 600 }}>
                    Filed. Welcome to the desk.
                  </h3>
                  <p className="max-w-[44ch] font-sans text-ink-soft leading-relaxed">
                    Thanks, {name.trim().split(" ")[0] || "reader"}. Your letter is
                    in the queue and the next edition is on its way to{" "}
                    <span className="font-mono text-vermillion">{email.trim()}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setName("")
                      setEmail("")
                      setMessage("")
                      setErrors({})
                    }}
                    className="mt-2 cursor-pointer border-2 border-ink bg-transparent px-5 py-2.5 label-mono text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                  >
                    Write another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                  <div>
                    <label htmlFor="name" className="label-mono mb-2 block text-ink">
                      Your name
                    </label>
                    <input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Hale"
                      aria-invalid={!!errors.name}
                      className={cn(fieldBase, errors.name ? "border-destructive" : "border-ink")}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 font-sans text-sm text-destructive">
                        <AlertCircle className="size-3.5" /> {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="label-mono mb-2 block text-ink">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@desk.com"
                      aria-invalid={!!errors.email}
                      className={cn(fieldBase, errors.email ? "border-destructive" : "border-ink")}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 font-sans text-sm text-destructive">
                        <AlertCircle className="size-3.5" /> {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="label-mono mb-2 block text-ink">
                      What would you file first?
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="The feature I'd lead with is…"
                      aria-invalid={!!errors.message}
                      className={cn(
                        fieldBase,
                        "resize-none",
                        errors.message ? "border-destructive" : "border-ink"
                      )}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 font-sans text-sm text-destructive">
                        <AlertCircle className="size-3.5" /> {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full cursor-pointer border-2 border-ink bg-ink px-6 py-3.5 label-mono text-paper transition-colors hover:bg-vermillion hover:border-vermillion focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                  >
                    Send my letter
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

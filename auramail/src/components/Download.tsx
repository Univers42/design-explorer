import { useState, type FormEvent } from "react"
import { ArrowRight, Check, Mail, AlertTriangle } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { Button } from "./ui/button"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Download() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const value = email.trim()
    if (!value) {
      setError("ENTER AN EMAIL. WE NEED IT.")
      return
    }
    if (!EMAIL_RE.test(value)) {
      setError("THAT EMAIL LOOKS BROKEN. TRY AGAIN.")
      return
    }
    setError("")
    setSent(true)
  }

  return (
    <section id="download" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="relative border-[3px] border-black bg-black p-8 text-white shadow-brut-lg sm:p-14">
        {/* corner stamp */}
        <div className="absolute -right-4 -top-4 rotate-6 border-[3px] border-black bg-[var(--accent-yellow)] px-3 py-1 font-mono text-xs font-bold uppercase tracking-tight text-black shadow-[3px_3px_0_0_#000]">
          Free to start
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-display text-[clamp(2rem,6vw,4.5rem)] font-bold uppercase leading-[0.86] tracking-brutal">
              GET YOUR
              <br />
              <span className="bg-[var(--accent-yellow)] px-2 text-black">
                INBOX BACK.
              </span>
            </h2>
            <p className="mt-6 max-w-md font-mono text-sm leading-relaxed text-white/70 sm:text-base">
              Drop your email. We'll send you the download link and a 60-second
              setup guide. No credit card. No spam — that would be deeply
              ironic.
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs font-bold uppercase">
              {["Mac · Windows · Web", "End-to-end encrypted", "Cancel anytime"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check className="size-4 stroke-[3] text-[var(--accent-green)]" />
                    {t}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* form card */}
          <div className="border-[3px] border-[var(--accent-yellow)] bg-[var(--paper)] p-6 text-black">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className="text-center"
                >
                  <div className="mx-auto grid h-16 w-16 place-items-center border-[3px] border-black bg-[var(--accent-green)] shadow-brut-sm">
                    <Check className="size-9 stroke-[3]" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-brutal">
                    CHECK YOUR MAIL.
                  </h3>
                  <p className="mt-2 font-mono text-sm text-[var(--muted-foreground)]">
                    Link is on its way to{" "}
                    <span className="bg-black px-1 font-bold text-[var(--accent-yellow)]">
                      {email}
                    </span>
                    . Last junk email you'll ever want.
                  </p>
                  <Button
                    className="mt-6"
                    variant="ink"
                    onClick={() => {
                      setSent(false)
                      setEmail("")
                    }}
                  >
                    Send to another address
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <label
                    htmlFor="email"
                    className="block font-display text-lg font-bold uppercase tracking-brutal"
                  >
                    Your email
                  </label>
                  <div className="flex items-center gap-3 border-[3px] border-black bg-white px-3">
                    <Mail className="size-5 shrink-0 stroke-[2.5]" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@work.com"
                      value={email}
                      aria-invalid={!!error}
                      aria-describedby={error ? "email-error" : undefined}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (error) setError("")
                      }}
                      className="h-14 w-full bg-transparent font-mono text-base outline-none placeholder:text-black/40"
                    />
                  </div>

                  {error && (
                    <p
                      id="email-error"
                      role="alert"
                      className="flex items-center gap-2 border-[3px] border-black bg-[var(--accent-red)] px-3 py-2 font-mono text-xs font-bold uppercase text-white"
                    >
                      <AlertTriangle className="size-4 stroke-[3]" />
                      {error}
                    </p>
                  )}

                  <Button type="submit" variant="primary" className="w-full">
                    Send me the link <ArrowRight className="size-5 stroke-[3]" />
                  </Button>
                  <p className="text-center font-mono text-[11px] uppercase text-[var(--muted-foreground)]">
                    By signing up you agree to absolutely reasonable terms.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

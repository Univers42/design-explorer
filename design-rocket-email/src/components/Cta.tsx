import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, CheckCircle2, Mail } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { PressButton } from "@/components/ui/PressButton"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Cta() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) {
      setError("Enter your email to start forging.")
      return
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError("That doesn't look like a valid email.")
      return
    }
    setError(null)
    setSent(true)
  }

  return (
    <section id="cta" className="px-3 py-20 sm:px-5">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="surface-leather stitched tex-grain relative overflow-hidden rounded-[28px] p-7 text-center sm:p-12">
            {/* corner rivets */}
            {[
              "left-3 top-3",
              "right-3 top-3",
              "left-3 bottom-3",
              "right-3 bottom-3",
            ].map((pos) => (
              <span
                key={pos}
                className={`rivet absolute ${pos} z-[4] h-3 w-3 rounded-full`}
              />
            ))}

            <span className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-brass-300">
              First Pull's On Us
            </span>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-[clamp(2rem,5.5vw,3.4rem)] font-bold leading-tight tracking-tight text-parchment-50 emboss">
              Forge your first campaign today
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-parchment-200/85">
              Free forever for up to 1,000 contacts. No card, no lock-in — just
              you, the press, and a list ready to grow.
            </p>

            <div className="mx-auto mt-9 max-w-lg">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                    className="surface-parchment tex-grain flex flex-col items-center gap-3 rounded-2xl px-6 py-8"
                  >
                    <div className="wax-seal flex h-16 w-16 items-center justify-center rounded-full">
                      <CheckCircle2
                        className="h-8 w-8 text-red-50"
                        strokeWidth={2.2}
                      />
                    </div>
                    <p className="font-display text-2xl font-bold text-leather-800 engrave">
                      Sealed and stamped!
                    </p>
                    <p className="max-w-sm text-[15px] text-leather-700/90">
                      A welcome letter is on its way to{" "}
                      <span className="font-semibold">{email}</span>. Check your
                      inbox to pull your first proof.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-left"
                  >
                    {/* brass-rimmed input slot */}
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <div className="surface-parchment relative flex-1 overflow-hidden rounded-xl">
                        <Mail
                          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-leather-600/70"
                          strokeWidth={2}
                        />
                        <label htmlFor="cta-email" className="sr-only">
                          Email address
                        </label>
                        <input
                          id="cta-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            if (error) setError(null)
                          }}
                          placeholder="you@studio.com"
                          aria-invalid={!!error}
                          className="w-full bg-transparent py-4 pl-12 pr-4 text-[16px] font-medium text-leather-900 placeholder:text-leather-600/50 focus:outline-none"
                        />
                      </div>
                      <PressButton
                        type="submit"
                        className="shrink-0 px-7 py-4 text-[17px]"
                      >
                        Start Forging
                        <ArrowRight
                          className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                          strokeWidth={2.5}
                        />
                      </PressButton>
                    </div>
                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3 pl-1 text-sm font-semibold text-brass-300"
                        role="alert"
                      >
                        {error}
                      </motion.p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

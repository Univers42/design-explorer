import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { CheckCircle2, ArrowUpRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Reveal } from "./Reveal"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Cta() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const value = email.trim()
    if (!value) {
      setError("Please enter your email.")
      return
    }
    if (!EMAIL_RE.test(value)) {
      setError("That doesn't look like a valid email.")
      return
    }
    setError(null)
    setSent(true)
  }

  return (
    <section id="cta" className="bg-[#FDFDFD] px-3 sm:px-6 py-10">
      <div className="relative mx-auto w-full max-w-[1320px] overflow-hidden rounded-2xl md:rounded-[2.5rem] bg-[#2563EB] px-6 py-20 md:py-28 text-center">
        {/* flat geometric shapes (no gradients) */}
        <span className="pointer-events-none absolute -top-12 -left-10 w-48 h-48 rounded-3xl bg-white/10 rotate-12" aria-hidden="true" />
        <span className="pointer-events-none absolute -bottom-16 right-6 w-56 h-56 rounded-full bg-[#FFF188]/15" aria-hidden="true" />
        <span className="pointer-events-none absolute top-10 right-1/4 w-10 h-10 rounded-lg bg-white/15 rotate-45" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-xl">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white">
              Start shipping your ideas today.
            </h2>
            <p className="mt-4 text-lg text-blue-100">
              Join 120,000 makers who turned their to-do lists into a launch
              record. Free forever — no card required.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className="mt-9 mx-auto flex max-w-md items-center justify-center gap-3 rounded-xl bg-white px-6 py-5"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#16a34a]" />
                  <p className="text-[15px] font-medium text-[#141414]">
                    You're in! Check {email} for your invite.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-9 mx-auto max-w-md text-left"
                >
                  <Label htmlFor="cta-email" className="sr-only">
                    Email address
                  </Label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Input
                      id="cta-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={email}
                      aria-invalid={!!error}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (error) setError(null)
                      }}
                      className="h-12 flex-1 rounded-xl border-transparent bg-white text-[#141414] text-base px-4"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#141414] text-white text-base font-medium hover:bg-black flat-trans cursor-pointer"
                    >
                      Get started
                      <ArrowUpRight className="w-5 h-5" />
                    </button>
                  </div>
                  {error && (
                    <p className="mt-3 text-sm font-medium text-[#FFF188]">
                      {error}
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

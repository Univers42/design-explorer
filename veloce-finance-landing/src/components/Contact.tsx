import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Check, Mail } from "lucide-react"
import { Reveal } from "./Reveal"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Status = "idle" | "loading" | "done"

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [status, setStatus] = useState<Status>("idle")
  const [shakeKey, setShakeKey] = useState(0)

  function validate() {
    const e: { name?: string; email?: string } = {}
    if (name.trim().length < 2) e.name = "Tell us your name"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Enter a valid email"
    return e
  }

  function submit(ev: React.FormEvent) {
    ev.preventDefault()
    if (status !== "idle") return
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      setShakeKey((k) => k + 1)
      if ("vibrate" in navigator) navigator.vibrate?.([6, 40, 6])
      return
    }
    setStatus("loading")
    setTimeout(() => {
      if ("vibrate" in navigator) navigator.vibrate?.([8, 30, 8])
      setStatus("done")
    }, 1100)
  }

  return (
    <section id="get-app" className="bg-[#f4f6fb] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="overflow-hidden rounded-[32px] border border-[rgba(0,4,31,0.08)] bg-white p-8 shadow-[0_30px_80px_-40px_rgba(0,4,31,0.5)] md:p-12">
            <div className="brand-grad-bg mb-6 grid h-12 w-12 place-items-center rounded-2xl text-white">
              <Mail className="h-6 w-6" />
            </div>
            <h2 className="font-manrope text-3xl font-semibold tracking-[-0.02em] text-[#00041f] md:text-4xl">
              Get early access at lightspeed.
            </h2>
            <p className="mt-3 font-inter text-[15px] text-[#49484f]">
              Join the waitlist and feel the difference. We'll only email you
              once — when it's your turn.
            </p>

            <AnimatePresence mode="wait">
              {status === "done" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
                  className="mt-8 flex items-center gap-4 rounded-2xl bg-[#22c55e]/12 p-6"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#22c55e]">
                    <svg viewBox="0 0 24 24" className="h-6 w-6">
                      <path
                        className="check-draw"
                        d="M5 12.5l4 4 10-10"
                        fill="none"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="font-manrope text-lg font-semibold text-[#00041f]">
                      You're on the list, {name.split(" ")[0]}!
                    </p>
                    <p className="font-inter text-sm text-[#49484f]">
                      Confirmation sent to {email}.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  className="mt-8 space-y-5"
                  noValidate
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    key={`name-${shakeKey}`}
                    className={errors.name ? "shake" : ""}
                  >
                    <Label
                      htmlFor="name"
                      className="mb-2 font-inter text-[#00041f]"
                    >
                      Full name
                    </Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        if (errors.name)
                          setErrors((p) => ({ ...p, name: undefined }))
                      }}
                      placeholder="Mara Lindqvist"
                      className="h-12 rounded-xl text-base"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p className="mt-1.5 font-inter text-sm text-[#ef4444]">
                        {errors.name}
                      </p>
                    )}
                  </motion.div>

                  <motion.div
                    key={`email-${shakeKey}`}
                    className={errors.email ? "shake" : ""}
                  >
                    <Label
                      htmlFor="email"
                      className="mb-2 font-inter text-[#00041f]"
                    >
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (errors.email)
                          setErrors((p) => ({ ...p, email: undefined }))
                      }}
                      placeholder="you@company.com"
                      className="h-12 rounded-xl text-base"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-inter text-sm text-[#ef4444]">
                        {errors.email}
                      </p>
                    )}
                  </motion.div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="pop ripple-host relative flex h-13 w-full items-center justify-center gap-2 overflow-hidden rounded-xl brand-grad-bg font-inter text-base font-semibold text-white disabled:opacity-90"
                  >
                    {status === "loading" ? (
                      <>
                        <span className="spinner" /> Joining…
                      </>
                    ) : (
                      <>
                        Join the waitlist <Check className="h-4 w-4" />
                      </>
                    )}
                  </button>
                  <p className="text-center font-inter text-xs text-[#6b6f7d]">
                    No spam. Unsubscribe anytime.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Reveal } from "./Reveal"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react"

type Errors = { name?: string; email?: string; amount?: string }

const AMOUNTS = ["$250k – $1M", "$1M – $5M", "$5M – $25M", "$25M+"]

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [amount, setAmount] = useState("")
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e: Errors = {}
    if (!name.trim()) e.name = "Please tell us your name."
    if (!email.trim()) e.email = "An email is required."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "That email looks off."
    if (!amount) e.amount = "Select a range so we can route you correctly."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setSent(true)
  }

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <div className="stage grid items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* left pitch */}
        <Reveal>
          <div className="panel-3d flex h-full flex-col justify-between rounded-3xl p-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400">
                Request access
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-steel-100 sm:text-4xl">
                Speak with our investor relations desk
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-steel-300">
                Tell us a little about your mandate. We will share the current data room and
                arrange a call with a partner — usually within two business days.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3 rounded-2xl chip-3d px-4 py-3.5">
              <ShieldCheck className="h-5 w-5 shrink-0 text-gold-400" />
              <p className="text-xs leading-relaxed text-steel-300">
                Available to accredited & institutional investors. Your details are handled
                under our confidentiality and KYC policy.
              </p>
            </div>
          </div>
        </Reveal>

        {/* form */}
        <Reveal delay={0.1}>
          <div className="panel-3d relative h-full overflow-hidden rounded-3xl p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col items-center justify-center py-10 text-center"
                >
                  <div className="float grid h-20 w-20 place-items-center rounded-full gold-foil">
                    <CheckCircle2 className="h-10 w-10" strokeWidth={2} />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-steel-100">
                    Request received
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-steel-300">
                    Thank you, {name.split(" ")[0] || "there"}. A member of our investor
                    relations team will reach out to {email} shortly with the data room.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setName("")
                      setEmail("")
                      setAmount("")
                      setMessage("")
                    }}
                    className="chip-3d mt-7 rounded-2xl px-5 py-2.5 text-sm font-semibold text-steel-100 transition-transform hover:-translate-y-0.5"
                  >
                    Submit another request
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
                  className="flex flex-col gap-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="name" className="text-steel-200">
                        Full name
                      </Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jordan Vance"
                        className="h-11 rounded-xl border-steel-300/15 bg-navy-950/50 text-steel-100 placeholder:text-steel-400"
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && (
                        <span className="text-xs text-burgundy" style={{ color: "#ff8197" }}>
                          {errors.name}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="email" className="text-steel-200">
                        Work email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@fund.com"
                        className="h-11 rounded-xl border-steel-300/15 bg-navy-950/50 text-steel-100 placeholder:text-steel-400"
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && (
                        <span className="text-xs" style={{ color: "#ff8197" }}>
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label className="text-steel-200">Allocation range</Label>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {AMOUNTS.map((a) => (
                        <button
                          key={a}
                          type="button"
                          onClick={() => setAmount(a)}
                          className={`rounded-xl px-2 py-2.5 text-xs font-semibold transition-all ${
                            amount === a
                              ? "gold-foil"
                              : "chip-3d text-steel-200 hover:-translate-y-0.5"
                          }`}
                        >
                          {a}
                        </button>
                      ))}
                    </div>
                    {errors.amount && (
                      <span className="text-xs" style={{ color: "#ff8197" }}>
                        {errors.amount}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="message" className="text-steel-200">
                      Anything else? <span className="text-steel-400">(optional)</span>
                    </Label>
                    <textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={3}
                      placeholder="Your mandate, timeline, questions…"
                      className="w-full resize-none rounded-xl border border-steel-300/15 bg-navy-950/50 px-3 py-2.5 text-sm text-steel-100 outline-none transition-shadow placeholder:text-steel-400 focus-visible:ring-2 focus-visible:ring-gold-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="rake group inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold gold-foil transition-transform hover:-translate-y-0.5"
                  >
                    Request the data room
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

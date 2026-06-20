import { useState, type FormEvent } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { Reveal } from "./Reveal"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string }

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!name.trim()) e.name = "Tell us your name."
    if (!email.trim()) e.email = "We need an email to reach you."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "That email looks off."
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
    <section id="contact" className="relative overflow-hidden py-28">
      {/* CTA video backdrop */}
      <div className="absolute inset-0">
        <VideoBg src="/cta.mp4" />
        <div className="absolute inset-0 bg-background/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="text-center">
          <h2 className="text-balance text-4xl font-extrabold sm:text-6xl">
            Get on the <span className="text-kinetic">flow list</span>.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            Join the early-access waitlist and we'll choreograph your first deep-work
            week — free.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="relative overflow-hidden rounded-3xl glass p-7 sm:p-9">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center py-8 text-center"
                >
                  <span className="grid size-16 place-items-center rounded-full bg-lime/15 animate-pulse-ring">
                    <CheckCircle2 className="size-8 text-lime" />
                  </span>
                  <h3 className="mt-5 text-2xl font-bold">You're on the list.</h3>
                  <p className="mt-2 max-w-sm text-sm text-muted">
                    Check your inbox — your motion-native focus week is being set up now.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 rounded-xl border border-white/15 px-5 py-2.5 text-sm font-medium transition-colors hover:border-white/30"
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
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-muted">Name</Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ada Lovelace"
                        aria-invalid={!!errors.name}
                        className="h-11 bg-surface-2/60"
                      />
                      {errors.name && <p className="text-xs text-magenta">{errors.name}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-muted">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ada@flow.dev"
                        aria-invalid={!!errors.email}
                        className="h-11 bg-surface-2/60"
                      />
                      {errors.email && <p className="text-xs text-magenta">{errors.email}</p>}
                    </div>
                  </div>
                  <button
                    type="submit"
                    className={cn(
                      "group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-volt px-6 py-3.5 font-semibold text-white",
                      "transition-transform duration-300 hover:scale-[1.02] active:scale-95"
                    )}
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    Claim my flow week
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                  <p className="text-center text-xs text-muted">
                    No spam. Just motion. Unsubscribe anytime.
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

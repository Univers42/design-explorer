import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Sparkles, Check, Leaf } from "lucide-react"
import { Reveal } from "./Reveal"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"

type Errors = { name?: string; email?: string }

export function Cta() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!name.trim()) e.name = "Tell us what to call you 🌱"
    if (!email.trim()) e.email = "We need an email to send your invite"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "That email looks a little wilted"
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  return (
    <section id="cta" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="clay relative overflow-hidden p-8 sm:p-12">
            <div className="clay-tint clay-grape pointer-events-none absolute -right-10 -top-10 size-44 rounded-[45%] opacity-50 blur-[1px] animate-[blob_20s_ease-in-out_infinite]" />
            <div className="clay-tint clay-peach pointer-events-none absolute -bottom-12 -left-8 size-40 rounded-[44%] opacity-50 animate-[blob_24s_ease-in-out_infinite]" />

            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              <div>
                <span className="clay-pill mb-4 inline-flex items-center gap-2 px-4 py-2 font-display text-sm font-semibold text-[color:var(--color-grape)]">
                  <Sparkles className="size-4" /> Join the bloom
                </span>
                <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                  Grow your first design{" "}
                  <span className="italic text-grad">today</span>
                </h2>
                <p className="mt-4 text-lg text-[color:var(--color-ink-soft)]">
                  Pop in your details and we'll send a friendly invite to the Bloom
                  studio — free to start, no card needed.
                </p>
              </div>

              <div className="clay-well rounded-[1.6rem] p-6">
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", bounce: 0.45 }}
                      className="flex flex-col items-center gap-4 py-6 text-center"
                    >
                      <span className="flex size-16 items-center justify-center rounded-full clay-tint clay-mint">
                        <Check className="size-8 text-[color:var(--color-ink)]" />
                      </span>
                      <h3 className="font-display text-2xl font-semibold">
                        You're in, {name.split(" ")[0]}! 🌸
                      </h3>
                      <p className="text-[color:var(--color-ink-soft)]">
                        Your invite is on its way to{" "}
                        <span className="font-semibold text-[color:var(--color-ink)]">
                          {email}
                        </span>
                        . Time to grow something lovely.
                      </p>
                      <Button
                        variant="light"
                        size="sm"
                        onClick={() => {
                          setSent(false)
                          setName("")
                          setEmail("")
                        }}
                      >
                        <Leaf className="size-4" /> Sign up another
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={onSubmit}
                      noValidate
                      className="space-y-4"
                    >
                      <div className="space-y-1.5">
                        <Label htmlFor="name">Your name</Label>
                        <Input
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Petal Greenleaf"
                          aria-invalid={!!errors.name}
                          autoComplete="name"
                        />
                        {errors.name && (
                          <p className="font-display text-sm font-medium text-[color:var(--color-bubble)]">
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="hello@bloom.studio"
                          aria-invalid={!!errors.email}
                          autoComplete="email"
                        />
                        {errors.email && (
                          <p className="font-display text-sm font-medium text-[color:var(--color-bubble)]">
                            {errors.email}
                          </p>
                        )}
                      </div>
                      <Button type="submit" variant="grape" className="w-full">
                        <Sparkles className="size-4" /> Get my invite
                      </Button>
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

import { useState } from "react"
import { motion } from "motion/react"
import { CheckCircle2, ArrowRight } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; size?: string }

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [size, setSize] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (!name.trim()) e.name = "Please enter your name."
    if (!email.trim()) e.email = "Please enter your email."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address."
    if (!size.trim()) e.size = "Pick a size so we can reserve your pair."
    return e
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSubmitted(true)
  }

  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-card to-[#0c0c0e]">
          <div className="grid gap-0 lg:grid-cols-2">
            <div className="relative p-9 sm:p-12">
              <div className="pointer-events-none absolute -left-16 -top-16 size-64 rounded-full bg-volt/15 blur-3xl" />
              <FadeUp>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-volt">
                  Early access
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Reserve your <span className="font-serif italic text-volt">VOLT</span>.
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Join the drop list and we'll hold your size for the next
                  release — no charge until it ships.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {["48-hour early shopping window", "Free express shipping", "First dibs on limited colorways"].map((t) => (
                    <li key={t} className="flex items-center gap-3">
                      <CheckCircle2 className="size-4 text-volt" />
                      {t}
                    </li>
                  ))}
                </ul>
              </FadeUp>
            </div>

            <div className="border-t border-white/10 bg-[#0a0a0c] p-9 sm:p-12 lg:border-l lg:border-t-0">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col items-center justify-center text-center"
                  role="status"
                >
                  <div className="grid size-16 place-items-center rounded-full bg-volt/15 text-volt">
                    <CheckCircle2 className="size-8" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold">You're on the list.</h3>
                  <p className="mt-2 text-muted-foreground">
                    We've reserved size {size} for {name.split(" ")[0]}. Watch{" "}
                    {email} for your early-access link.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setName("")
                      setEmail("")
                      setSize("")
                    }}
                    className="mt-6 text-sm font-semibold text-volt underline-offset-4 hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt rounded"
                  >
                    Reserve another size
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                  <div>
                    <Label htmlFor="name" className="mb-2 text-foreground">Full name</Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Mo Farah"
                      aria-invalid={!!errors.name}
                      className="h-11"
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
                  </div>

                  <div>
                    <Label htmlFor="email" className="mb-2 text-foreground">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@racing.com"
                      aria-invalid={!!errors.email}
                      className="h-11"
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
                  </div>

                  <div>
                    <Label htmlFor="size" className="mb-2 text-foreground">US size</Label>
                    <select
                      id="size"
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                      aria-invalid={!!errors.size}
                      className={cn(
                        "h-11 w-full rounded-md border border-input bg-input/30 px-3 text-sm text-foreground outline-none transition-[color,box-shadow] cursor-pointer",
                        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
                        errors.size && "border-destructive"
                      )}
                    >
                      <option value="" disabled>Select your size</option>
                      {["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12", "13"].map((s) => (
                        <option key={s} value={s} className="bg-card">US {s}</option>
                      ))}
                    </select>
                    {errors.size && <p className="mt-1.5 text-xs text-destructive">{errors.size}</p>}
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-volt px-6 py-3.5 text-base font-bold text-[#08080a] transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
                  >
                    Reserve my pair
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <p className="text-center text-xs text-muted-foreground">
                    No charge today. We'll only email you about the drop.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

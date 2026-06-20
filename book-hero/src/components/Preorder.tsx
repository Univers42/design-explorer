import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { CheckCircle2, Mail, BookOpen } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = { name?: string; email?: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Preorder() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [edition, setEdition] = useState("Collector's First Edition")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): boolean => {
    const next: Errors = {}
    if (name.trim().length < 2) next.name = "Please tell us your name."
    if (!EMAIL_RE.test(email.trim())) next.email = "Enter a valid email address."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSent(true)
  }

  return (
    <section id="preorder" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <FadeUp>
          <div className="glass-strong glass-sheen relative overflow-hidden rounded-[2.4rem] p-8 sm:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
              <div>
                <p className="text-sm font-semibold tracking-[0.2em] text-fuchsia uppercase">
                  Reserve your copy
                </p>
                <h2 className="mt-3 font-serif text-4xl font-black tracking-tight sm:text-5xl">
                  Hold a number from the{" "}
                  <span className="text-gradient">first print run.</span>
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Only 2,000 signed and numbered first editions exist. Reserve
                  yours and we'll email you the moment they ship.
                </p>
                <ul className="mt-6 space-y-2 text-sm text-foreground/80">
                  <li className="flex items-center gap-2">
                    <BookOpen className="size-4 text-violet" /> No payment until
                    it ships
                  </li>
                  <li className="flex items-center gap-2">
                    <Mail className="size-4 text-violet" /> One email, never any
                    spam
                  </li>
                </ul>
              </div>

              <div className="relative min-h-[20rem]">
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="glass flex h-full flex-col items-center justify-center rounded-3xl p-8 text-center"
                    >
                      <CheckCircle2 className="size-14 text-teal" />
                      <h3 className="mt-4 font-serif text-2xl font-bold">
                        You're on the list, {name.split(" ")[0]}!
                      </h3>
                      <p className="mt-2 text-muted-foreground">
                        We've reserved your {edition}. A confirmation is on its
                        way to{" "}
                        <span className="font-semibold text-foreground">
                          {email}
                        </span>
                        .
                      </p>
                      <Button
                        variant="glass"
                        className="mt-6"
                        onClick={() => {
                          setSent(false)
                          setName("")
                          setEmail("")
                        }}
                      >
                        Reserve another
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
                      className="glass flex flex-col gap-4 rounded-3xl p-7"
                    >
                      <div className="grid gap-1.5">
                        <Label htmlFor="name">Your name</Label>
                        <Input
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Sera Vance"
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? "name-err" : undefined}
                        />
                        {errors.name && (
                          <p id="name-err" className="text-xs text-destructive">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="grid gap-1.5">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@vellmire.city"
                          aria-invalid={!!errors.email}
                          aria-describedby={
                            errors.email ? "email-err" : undefined
                          }
                        />
                        {errors.email && (
                          <p id="email-err" className="text-xs text-destructive">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div className="grid gap-1.5">
                        <Label htmlFor="edition">Edition</Label>
                        <select
                          id="edition"
                          value={edition}
                          onChange={(e) => setEdition(e.target.value)}
                          className="h-12 w-full cursor-pointer rounded-2xl border border-[var(--glass-border)] bg-[var(--input)] px-4 text-sm text-foreground backdrop-blur-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
                        >
                          <option>Digital</option>
                          <option>Collector's First Edition</option>
                          <option>Listen + Read</option>
                        </select>
                      </div>

                      <Button type="submit" size="lg" className="mt-2 w-full">
                        Reserve my copy
                      </Button>
                      <p className="text-center text-xs text-muted-foreground">
                        By reserving you agree to a single launch-day email.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

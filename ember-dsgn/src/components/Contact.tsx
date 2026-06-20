import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Check, ArrowUpRight, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

const BUDGETS = ["< $10k", "$10k–$25k", "$25k–$50k", "$50k+"]

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [budget, setBudget] = useState(BUDGETS[1])
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle")

  const validate = (): Errors => {
    const e: Errors = {}
    if (!name.trim()) e.name = "Please tell us your name."
    if (!email.trim()) e.email = "An email is required."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "That email doesn't look right."
    if (!message.trim()) e.message = "A short brief helps us reply well."
    else if (message.trim().length < 10)
      e.message = "Tell us a little more (10+ characters)."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    setStatus("sending")
    // simulate request
    window.setTimeout(() => setStatus("sent"), 900)
  }

  const reset = () => {
    setName("")
    setEmail("")
    setBudget(BUDGETS[1])
    setMessage("")
    setErrors({})
    setStatus("idle")
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0b0b0b] py-24 md:py-32"
    >
      {/* ambient ember glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[60vw] -translate-x-1/2 rounded-full bg-ember/10 blur-[140px]" />

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-6 md:px-12 lg:grid-cols-2">
        <FadeUp>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-ember">
            Start a project
          </span>
          <h2 className="mt-4 text-4xl font-[900] uppercase leading-[0.95] tracking-tighter text-white md:text-6xl">
            Let's make something that burns.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            Tell us what you're building. We reply to every serious inquiry
            within two business days — usually with questions that sharpen the
            idea.
          </p>
          <div className="mt-10 flex flex-col gap-3 text-sm">
            <a
              href="mailto:studio@ember.dsgn"
              className="w-fit cursor-pointer font-semibold text-white transition-colors hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
            >
              studio@ember.dsgn
            </a>
            <span className="text-muted-foreground">
              23 Industrial Lane, Unit 5 — London, UK, E2 8AA
            </span>
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="relative rounded-sm border border-white/10 bg-card p-7 md:p-9">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <div className="flex size-14 items-center justify-center rounded-full bg-ember text-primary-foreground">
                    <Check className="size-7" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-white">
                    Message received.
                  </h3>
                  <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                    Thanks {name.split(" ")[0] || "there"} — your brief is in our
                    inbox. Expect a reply within two business days.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-8 cursor-pointer text-[11px] font-bold uppercase tracking-widest text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
                  >
                    Send another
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
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name" className="text-white/80">
                      Name
                    </Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      aria-invalid={!!errors.name}
                      className="h-11"
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive">{errors.name}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email" className="text-white/80">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@studio.com"
                      aria-invalid={!!errors.email}
                      className="h-11"
                    />
                    {errors.email && (
                      <p className="text-xs text-destructive">{errors.email}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label className="text-white/80">Budget</Label>
                    <div className="flex flex-wrap gap-2">
                      {BUDGETS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(b)}
                          className={cn(
                            "cursor-pointer rounded-sm border px-3 py-2 text-[11px] font-bold uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60",
                            budget === b
                              ? "border-ember bg-ember/15 text-ember"
                              : "border-white/15 text-white/60 hover:border-white/30 hover:text-white"
                          )}
                          aria-pressed={budget === b}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="message" className="text-white/80">
                      Project brief
                    </Label>
                    <textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      placeholder="What are you building, and what does success look like?"
                      aria-invalid={!!errors.message}
                      className={cn(
                        "w-full resize-none rounded-sm border border-input bg-input/30 px-3 py-2.5 text-sm text-white outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
                        errors.message && "border-destructive ring-destructive/20"
                      )}
                    />
                    {errors.message && (
                      <p className="text-xs text-destructive">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm bg-ember px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Sending
                      </>
                    ) : (
                      <>
                        Send the brief
                        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

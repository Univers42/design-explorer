import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, Check, Loader2, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type Status = "idle" | "loading" | "done"
type Errors = { name?: string; email?: string }

const planChoices = ["Product Design", "Growth Partner", "Not sure yet"]

export function Cta() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [plan, setPlan] = useState(planChoices[2])
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>("idle")

  const validate = (): boolean => {
    const next: Errors = {}
    if (name.trim().length < 2) next.name = "Tell us your name"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "Enter a valid email"
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (status === "loading") return
    if (!validate()) return
    setStatus("loading")
    window.setTimeout(() => setStatus("done"), 1100)
  }

  return (
    <section id="cta" className="scroll-mt-20 py-20 md:py-28">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[32px] border-2 border-foreground/10 bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-16">
          {/* accent glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full opacity-40 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--accent), transparent 70%)" }}
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-2">
            {/* left: pitch */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)]/15 px-3 py-1 text-xs font-bold text-[var(--accent)]">
                <span className="live-dot size-2 rounded-full bg-[var(--accent)]" />
                Free, no commitment
              </span>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                Get a free plan recommendation.
              </h2>
              <p className="mt-4 max-w-md text-primary-foreground/75">
                Answer two quick fields and we'll tell you exactly which package fits you —
                with a conversion teardown of your current page, on the house.
              </p>
              <ul className="mt-6 space-y-2.5">
                {[
                  "Personalised plan match in 2 minutes",
                  "A free conversion teardown of your page",
                  "30-day lift guarantee on the Growth plan",
                ].map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm text-primary-foreground/85">
                    <span className="grid size-5 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-foreground)]">
                      <Check className="size-3" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* right: form card */}
            <div className="rounded-3xl bg-card p-6 text-foreground sm:p-8">
              <AnimatePresence mode="wait">
                {status === "done" ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center py-8 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.05 }}
                      className="grid size-16 place-items-center rounded-full bg-[var(--success)]/15 text-[var(--success)]"
                    >
                      <Check className="size-8" />
                    </motion.span>
                    <h3 className="mt-5 font-display text-2xl font-semibold">You're in, {name.split(" ")[0]}.</h3>
                    <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                      We'll email <span className="font-semibold text-foreground">{email}</span> within
                      one business day with your <span className="font-semibold text-foreground">{plan}</span> match
                      and teardown.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-6"
                      onClick={() => {
                        setStatus("idle")
                        setName("")
                        setEmail("")
                        setPlan(planChoices[2])
                        setErrors({})
                      }}
                    >
                      Send another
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
                    <div>
                      <label htmlFor="cta-name" className="mb-1.5 block text-sm font-semibold">
                        Your name
                      </label>
                      <Input
                        id="cta-name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value)
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }))
                        }}
                        placeholder="Maya Okonkwo"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "err-name" : undefined}
                      />
                      {errors.name && (
                        <p id="err-name" className="mt-1 text-xs font-medium text-[var(--destructive)]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cta-email" className="mb-1.5 block text-sm font-semibold">
                        Work email
                      </label>
                      <Input
                        id="cta-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }))
                        }}
                        placeholder="you@company.com"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "err-email" : undefined}
                      />
                      {errors.email && (
                        <p id="err-email" className="mt-1 text-xs font-medium text-[var(--destructive)]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="mb-1.5 block text-sm font-semibold">Leaning toward</span>
                      <div className="flex flex-wrap gap-2">
                        {planChoices.map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setPlan(p)}
                            className={cn(
                              "cursor-pointer rounded-full border-2 px-3.5 py-1.5 text-sm font-medium transition-all",
                              plan === p
                                ? "border-accent bg-[var(--accent)]/20 text-foreground"
                                : "border-foreground/12 text-muted-foreground hover:border-foreground/25"
                            )}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>

                    <Button
                      type="submit"
                      variant="cta"
                      size="lg"
                      disabled={status === "loading"}
                      className="group w-full"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="animate-spin" /> Matching you…
                        </>
                      ) : (
                        <>
                          Get my recommendation
                          <ArrowRight className="transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </Button>

                    <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                      <ShieldCheck className="size-3.5 text-[var(--success)]" />
                      No spam. Unsubscribe anytime.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

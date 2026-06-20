import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { LiquidBg } from "@/components/LiquidBg"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Status = "idle" | "loading" | "done"

export function Join() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState<string | null>(null)

  const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!name.trim()) {
      setError("Please tell us your name.")
      return
    }
    if (!validEmail(email)) {
      setError("Please enter a valid email address.")
      return
    }
    setStatus("loading")
    window.setTimeout(() => setStatus("done"), 900)
  }

  return (
    <section id="join" className="relative px-6 py-24 md:py-32">
      <LiquidBg />
      <div className="mx-auto max-w-5xl">
        <FadeUp>
          <div className="glass-iris relative overflow-hidden rounded-[2.5rem] p-8 md:p-14">
            {/* iridescent corner glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-50 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(124,92,255,0.5), transparent 70%)",
              }}
            />
            <div className="relative grid items-center gap-10 md:grid-cols-2">
              <div>
                <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-iris-violet">
                  Open your wallet
                </p>
                <h2
                  className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl"
                  style={{ letterSpacing: "-0.03em" }}
                >
                  Put your dollars
                  <br />
                  <span className="text-iris">to work today.</span>
                </h2>
                <p className="mt-4 max-w-md text-lg text-muted-foreground">
                  Join the waitlist for early access to USD Halo. No fees, no
                  lockups — just a dollar that earns the moment it arrives.
                </p>
              </div>

              <div className="glass-strong rounded-3xl p-6 md:p-8">
                <AnimatePresence mode="wait">
                  {status === "done" ? (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col items-center gap-3 py-8 text-center"
                    >
                      <CheckCircle2 className="h-14 w-14 text-iris-violet" />
                      <h3 className="font-display text-2xl font-semibold text-foreground">
                        You're on the list.
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Welcome aboard, {name.split(" ")[0] || "friend"}. We'll
                        email <span className="font-medium">{email}</span> the
                        moment your wallet is ready.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setStatus("idle")
                          setName("")
                          setEmail("")
                        }}
                        className="mt-2 cursor-pointer text-sm font-medium text-iris-violet underline-offset-4 hover:underline"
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
                      className="flex flex-col gap-4"
                    >
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="name" className="text-foreground">
                          Full name
                        </Label>
                        <Input
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ada Lovelace"
                          className="h-11 rounded-xl border-white/70 bg-white/60 text-foreground placeholder:text-muted-foreground/70 focus-visible:ring-iris-violet/40"
                          aria-invalid={!!error && !name.trim()}
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="email" className="text-foreground">
                          Email address
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="ada@halo.money"
                          className="h-11 rounded-xl border-white/70 bg-white/60 text-foreground placeholder:text-muted-foreground/70 focus-visible:ring-iris-violet/40"
                          aria-invalid={!!error && !validEmail(email)}
                        />
                      </div>

                      {error && (
                        <p className="text-sm font-medium text-destructive">
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="liquid-btn mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3 text-base font-medium text-primary-foreground transition-colors duration-300 hover:bg-foreground/90 disabled:opacity-70"
                      >
                        {status === "loading" ? (
                          <>
                            <Loader2 className="h-5 w-5 animate-spin" />
                            Joining…
                          </>
                        ) : (
                          <>
                            Join the waitlist
                            <ArrowRight className="h-5 w-5" />
                          </>
                        )}
                      </button>
                      <p className="text-center text-xs text-muted-foreground">
                        Self-custody. We never hold your funds.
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

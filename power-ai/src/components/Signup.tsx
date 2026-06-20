import { useState } from "react"
import { motion } from "motion/react"
import { Check, ArrowRight, Clock, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Errors = { name?: string; email?: string }

export function Signup() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Enter a valid work email."
    return e
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    setLoading(true)
    // simulate a request -> success feedback (conversion-optimized loading state)
    setTimeout(() => {
      setLoading(false)
      setDone(true)
    }, 900)
  }

  return (
    <section
      id="signup"
      className="relative scroll-mt-20 overflow-hidden bg-hero-ink py-24 text-hero-fg"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-1/4 top-0 h-[40vh] w-[50vw] rounded-full bg-accent/25 blur-[120px] animate-blob" />
        <div className="absolute bottom-0 right-0 h-[40vh] w-[45vw] rounded-full bg-primary/30 blur-[120px] animate-blob [animation-delay:-6s]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-urgency/40 bg-urgency/10 px-3 py-1.5 text-xs font-semibold text-urgency">
            <Clock className="size-3.5" />
            Launch pricing ends in 6 days
          </span>
          <h2 className="mt-5 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
            Put your busywork on
            <span className="bg-gradient-to-r from-accent via-orange-400 to-amber-300 bg-clip-text text-transparent">
              {" "}
              autopilot
            </span>{" "}
            today
          </h2>
          <p className="mt-4 max-w-md text-lg text-hero-fg/75">
            Join 28,000+ teams shipping 10× faster. Free forever plan, no card,
            cancel anytime.
          </p>
          <ul className="mt-6 space-y-2.5">
            {[
              "200 AI actions free, every month",
              "Live in under 2 minutes",
              "SOC 2 Type II · zero data retention",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-hero-fg/85">
                <Check className="size-5 text-success" strokeWidth={3} />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute -inset-1 rounded-[1.6rem] bg-gradient-to-br from-accent/40 via-primary/30 to-transparent blur-xl" />
          <div className="relative rounded-3xl border border-white/15 bg-card p-7 text-foreground sm:p-8">
            {done ? (
              <div className="animate-rise py-6 text-center">
                <div className="mx-auto grid size-14 place-items-center rounded-full bg-success text-white">
                  <Check className="size-7" strokeWidth={3} />
                </div>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight">
                  You&apos;re in, {name.split(" ")[0]}!
                </h3>
                <p className="mt-2 text-muted-foreground">
                  We sent a magic link to{" "}
                  <span className="font-medium text-foreground">{email}</span>.
                  Check your inbox to launch your workspace.
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => {
                    setDone(false)
                    setName("")
                    setEmail("")
                  }}
                >
                  Create another workspace
                </Button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-extrabold tracking-tight">
                  Claim your free workspace
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  No credit card required.
                </p>
                <form onSubmit={submit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="su-name" className="mb-1.5 block text-sm font-semibold">
                      Full name
                    </label>
                    <Input
                      id="su-name"
                      placeholder="Ada Lovelace"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }))
                      }}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "su-name-err" : undefined}
                    />
                    {errors.name && (
                      <p id="su-name-err" className="mt-1.5 text-sm font-medium text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="su-email" className="mb-1.5 block text-sm font-semibold">
                      Work email
                    </label>
                    <Input
                      id="su-email"
                      type="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }))
                      }}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "su-email-err" : undefined}
                    />
                    {errors.email && (
                      <p id="su-email-err" className="mt-1.5 text-sm font-medium text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    variant="cta"
                    size="lg"
                    className="w-full cta-glow"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        Creating…
                      </>
                    ) : (
                      <>
                        Start free now
                        <ArrowRight className="size-4" />
                      </>
                    )}
                  </Button>
                </form>
                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="size-3.5 text-success" />
                  By continuing you agree to our terms. We never sell your data.
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

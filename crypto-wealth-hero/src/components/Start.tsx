import { useState, type FormEvent } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = { name?: string; email?: string }

export function Start() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email."
    return e
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  return (
    <section id="start" className="rule-t bg-blue px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <span className="chip border-paper bg-paper text-ink">Get started</span>
          <h2 className="mt-4 text-4xl text-paper sm:text-5xl">
            Open your flat wallet in minutes.
          </h2>
          <p className="mt-4 max-w-md text-lg font-medium text-paper/85">
            No paperwork. No hidden fees. Just bold numbers and a balance that
            grows. Join 2.1M people stacking on Coinflat.
          </p>
          <ul className="mt-6 flex flex-col gap-2 text-paper">
            {["Zero deposit fees", "0.1% flat trades", "$250M insured custody"].map(
              (b) => (
                <li key={b} className="flex items-center gap-2 font-bold">
                  <CheckCircle2 className="size-5 text-amber" /> {b}
                </li>
              )
            )}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[4px] border-2 border-ink bg-paper p-6 sm:p-8">
            {sent ? (
              <div
                className="flex flex-col items-start gap-3"
                role="status"
                aria-live="polite"
              >
                <span className="flex size-12 items-center justify-center rounded-[4px] border-2 border-ink bg-emerald text-ink">
                  <CheckCircle2 className="size-6" />
                </span>
                <h3 className="text-2xl">You're on the list, {name.split(" ")[0]}!</h3>
                <p className="font-medium text-ink/70">
                  Check <strong>{email}</strong> — we just sent your account setup
                  link. Welcome to flat-out simple investing.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSent(false)
                    setName("")
                    setEmail("")
                  }}
                >
                  Open another account
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                <h3 className="text-2xl">Create your account</h3>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Full name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Satoshi Nakamoto"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-err" : undefined}
                  />
                  {errors.name && (
                    <p id="name-err" className="text-sm font-bold text-coral">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@wallet.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-err" : undefined}
                  />
                  {errors.email && (
                    <p id="email-err" className="text-sm font-bold text-coral">
                      {errors.email}
                    </p>
                  )}
                </div>
                <Button type="submit" variant="amber" size="lg" className="w-full">
                  Open free account <ArrowRight className="size-4" />
                </Button>
                <p className="text-xs font-semibold text-ink/55">
                  By continuing you agree to Coinflat's flat, no-nonsense Terms.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

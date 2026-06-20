import { useState, type FormEvent } from "react"
import { CheckCircle2, Sprout } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = { name?: string; email?: string }

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!name.trim()) e.name = "Tell us what to call you."
    if (!email.trim()) e.email = "We need a way to reach you."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "That email looks a little wild."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
    }
  }

  return (
    <section id="join" className="relative py-28">
      <div className="mx-auto max-w-4xl px-5">
        <Reveal className="relative overflow-hidden rounded-[2.6rem] glass-cell p-8 md:p-14">
          {/* breathing biolum aura */}
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 animate-morph animate-pulse-glow bg-chloro/25"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 animate-morph-slow animate-pulse-glow bg-cell/20"
            aria-hidden
          />

          <div className="relative">
            <span className="text-xs uppercase tracking-[0.28em] text-biolum">
              Plant a spore
            </span>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.2rem)] leading-tight text-spore">
              Begin your living ritual.
            </h2>
            <p className="mt-3 max-w-xl text-mist">
              Join the waitlist for your free biome reading. We grow each batch
              to order, so spots open one cycle at a time.
            </p>

            {sent ? (
              <div className="mt-10 flex flex-col items-center gap-4 rounded-[2rem] border border-chloro/30 bg-bark/40 p-10 text-center">
                <span className="grid size-16 animate-breathe place-items-center rounded-full bg-chloro/15 text-chloro">
                  <CheckCircle2 className="size-9" />
                </span>
                <h3 className="font-display text-2xl text-spore">
                  Your spore is planted.
                </h3>
                <p className="max-w-md text-mist">
                  Thank you, {name.split(" ")[0] || "friend"}. We will send your
                  biome reading and first ritual invitation to{" "}
                  <span className="text-biolum-2">{email}</span> soon.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSent(false)
                    setName("")
                    setEmail("")
                  }}
                >
                  Plant another
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="mt-10 grid gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="name">Your name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="River Hollow"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-err" : undefined}
                  />
                  {errors.name && (
                    <p id="name-err" className="text-sm text-cell-2">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@wildmail.earth"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-err" : undefined}
                  />
                  {errors.email && (
                    <p id="email-err" className="text-sm text-cell-2">
                      {errors.email}
                    </p>
                  )}
                </div>

                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  <Sprout className="size-4" />
                  Join the waitlist
                </Button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

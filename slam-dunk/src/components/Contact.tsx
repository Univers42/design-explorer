import { useState, type FormEvent } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = { name?: string; email?: string }

export default function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!name.trim()) e.name = "Drop your name."
    if (!email.trim()) e.email = "We need an email."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      e.email = "That email looks off."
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
    <section id="join" className="relative overflow-hidden border-b-[3px] border-ink bg-purple py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 stripe-band opacity-[0.06]" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <div className="border-[4px] border-ink bg-paper p-7 shadow-block-lg sm:p-10">
          <div className="text-center">
            <span className="inline-block -rotate-2 border-[3px] border-ink bg-yellow px-3 py-1 font-display text-xs uppercase tracking-widest text-ink shadow-block-sm">
              Get On The List
            </span>
            <h2 className="mt-5 font-display text-[clamp(2rem,5.5vw,3.5rem)] uppercase leading-[0.95] tracking-tight text-ink">
              Never miss a <span className="text-pink">drop</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md font-sans text-lg font-medium text-ink/75">
              Join 240k ballers. Early access, restock alerts, and a welcome code
              for 10% off your first pair.
            </p>
          </div>

          {sent ? (
            <div
              role="status"
              className="mt-8 flex flex-col items-center gap-3 border-[3px] border-ink bg-green p-8 text-center shadow-block"
            >
              <CheckCircle2 className="size-12" strokeWidth={2.4} />
              <p className="font-display text-2xl uppercase tracking-tight text-ink">
                You're in the game!
              </p>
              <p className="font-sans font-medium text-ink/80">
                Check your inbox for the welcome code. See you on the court.
              </p>
              <Button variant="dark" className="mt-2" onClick={() => setSent(false)}>
                Sign up another
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-5">
              <div className="grid gap-2">
                <Label htmlFor="name" className="font-display text-sm uppercase tracking-wide text-ink">
                  Name
                </Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-err" : undefined}
                />
                {errors.name && (
                  <p id="name-err" className="font-sans text-sm font-bold text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email" className="font-display text-sm uppercase tracking-wide text-ink">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-err" : undefined}
                />
                {errors.email && (
                  <p id="email-err" className="font-sans text-sm font-bold text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" className="mt-1 w-full">
                Lock Me In <Send className="size-5" />
              </Button>
              <p className="text-center font-sans text-xs font-medium text-muted-foreground">
                No spam. Unsubscribe in one tap.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

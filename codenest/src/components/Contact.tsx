import { useState, type FormEvent } from "react"
import { CheckCircle2, Send, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FadeUp } from "@/components/FadeUp"

type Errors = { name?: string; email?: string; goal?: string }

export function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})

  const validate = (data: FormData): Errors => {
    const next: Errors = {}
    const name = String(data.get("name") || "").trim()
    const email = String(data.get("email") || "").trim()
    const goal = String(data.get("goal") || "").trim()
    if (name.length < 2) next.name = "Tell us your name (2+ chars)."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Enter a valid email address."
    if (goal.length < 4) next.goal = "What do you want to build?"
    return next
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const next = validate(data)
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSent(true)
      form.reset()
    }
  }

  return (
    <section id="contact" className="px-3 py-20 sm:px-5 lg:py-28">
      <div className="mx-auto max-w-4xl">
        <FadeUp>
          <div className="nb-card relative overflow-hidden bg-cyan p-6 sm:p-10">
            {/* corner sticker */}
            <span className="absolute -right-6 -top-6 hidden size-24 rotate-12 place-items-center border-[3px] border-ink bg-yellow sm:grid">
              <span className="-rotate-12 font-display text-xs font-black uppercase leading-tight">
                Free
                <br />
                trial
              </span>
            </span>

            <span className="nb-tag nb-rot-1 bg-paper">Get started</span>
            <h2 className="mt-5 max-w-xl font-display text-3xl font-black uppercase leading-[0.95] tracking-tight sm:text-4xl">
              Start your first
              <br />
              project today.
            </h2>
            <p className="mt-3 max-w-md font-grotesk text-ink/80">
              Drop your details and we'll set up a free CodeNest workspace for
              you.
            </p>

            {sent ? (
              <div className="mt-8 border-[3px] border-ink bg-lime p-6 shadow-[6px_6px_0_0_var(--color-ink)]">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="size-8" strokeWidth={2.4} />
                  <h3 className="font-display text-2xl font-black uppercase">
                    You're in!
                  </h3>
                </div>
                <p className="mt-2 font-grotesk text-ink/80">
                  Check your inbox — your workspace link is on the way. Time to
                  build something.
                </p>
                <Button
                  variant="ink"
                  className="mt-5"
                  onClick={() => setSent(false)}
                >
                  <RotateCcw className="size-4" /> Send another
                </Button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="mt-8 grid gap-5 border-[3px] border-ink bg-paper p-5 shadow-[6px_6px_0_0_var(--color-ink)] sm:p-6"
              >
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Ada Lovelace"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <FieldError msg={errors.name} />}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="ada@example.com"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <FieldError msg={errors.email} />}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="goal">What do you want to build?</Label>
                  <Input
                    id="goal"
                    name="goal"
                    placeholder="A SaaS, a portfolio, a career switch…"
                    aria-invalid={!!errors.goal}
                  />
                  {errors.goal && <FieldError msg={errors.goal} />}
                </div>

                <Button type="submit" size="lg" variant="pink" className="mt-1">
                  Claim free workspace <Send className="size-4" />
                </Button>
              </form>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

function FieldError({ msg }: { msg: string }) {
  return (
    <p
      role="alert"
      className="border-l-[3px] border-destructive bg-[#fff0ef] px-2 py-1 font-mono text-xs font-bold text-destructive"
    >
      {msg}
    </p>
  )
}

import { useState, type FormEvent } from "react"
import { Check, ArrowRight, AlertTriangle } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = { name?: string; email?: string; message?: string }

const BUDGETS = ["< 5K", "5–15K", "15–50K", "50K+"] as const

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [budget, setBudget] = useState<string>("5–15K")
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Tell me your name (2+ chars)."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "A real email, please."
    if (message.trim().length < 10)
      e.message = "Give me 10+ characters to work with."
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
    <section id="contact" className="bg-blue py-16 text-paper md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <FadeUp>
            <div>
              <span className="label-mono inline-block border-2 border-paper bg-paper px-2 py-1 text-ink">
                ( SEND A SIGNAL )
              </span>
              <h2 className="mt-4 font-sans text-5xl font-bold uppercase leading-[0.9] tracking-tighter md:text-7xl">
                Start a<br />
                <span className="text-outline-paper">project.</span>
              </h2>
              <p className="mt-5 max-w-md font-mono text-sm leading-relaxed text-paper/85">
                Got something loud to build? Tell me what it is and where it's
                going. One human reads every message and replies within one
                working day.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href="mailto:jett@cosmic.studio"
                  className="w-fit cursor-pointer border-2 border-paper bg-ink px-4 py-2 font-mono text-sm font-bold uppercase tracking-wide shadow-brutal-white press hover:bg-red"
                >
                  jett@cosmic.studio
                </a>
                <span className="label-mono text-paper/70">
                  Low Earth Orbit — replies in UTC+1
                </span>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.08}>
            <div className="border-brutal bg-paper p-6 text-ink shadow-brutal-white md:p-8">
              {sent ? (
                <div
                  role="status"
                  className="flex flex-col items-start gap-4 py-6"
                >
                  <span className="flex size-16 items-center justify-center border-brutal bg-yellow shadow-brutal-sm">
                    <Check className="size-9" strokeWidth={3} />
                  </span>
                  <h3 className="font-sans text-3xl font-bold uppercase tracking-tight">
                    Signal received.
                  </h3>
                  <p className="font-mono text-sm leading-relaxed text-ink/75">
                    Thanks, {name.split(" ")[0] || "friend"}. Your message is in
                    orbit — expect a reply at{" "}
                    <span className="bg-yellow px-1 font-bold">{email}</span>{" "}
                    within one working day.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSent(false)
                      setName("")
                      setEmail("")
                      setMessage("")
                      setBudget("5–15K")
                      setErrors({})
                    }}
                  >
                    Send another
                  </Button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name" className="label-mono">
                      Name
                    </Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Buzz Aldrin"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <FieldError msg={errors.name} />}
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email" className="label-mono">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@planet.com"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <FieldError msg={errors.email} />}
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="label-mono">Budget</span>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {BUDGETS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(b)}
                          aria-pressed={budget === b}
                          className={`cursor-pointer border-brutal px-2 py-2 font-mono text-xs font-bold uppercase press ${
                            budget === b
                              ? "bg-ink text-paper shadow-brutal-sm"
                              : "bg-paper text-ink hover:bg-yellow"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="message" className="label-mono">
                      The brief
                    </Label>
                    <textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      placeholder="What are we building and why does it matter?"
                      aria-invalid={!!errors.message}
                      className={`w-full resize-none rounded-none border-brutal bg-paper px-4 py-3 font-mono text-base text-ink outline-none placeholder:text-ink/45 focus-visible:bg-yellow focus-visible:shadow-brutal-sm ${
                        errors.message ? "bg-red text-paper placeholder:text-paper/70" : ""
                      }`}
                    />
                    {errors.message && <FieldError msg={errors.message} />}
                  </div>

                  <Button type="submit" variant="red" size="lg" className="w-full">
                    Transmit <ArrowRight className="size-5" />
                  </Button>
                </form>
              )}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

function FieldError({ msg }: { msg: string }) {
  return (
    <span className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-red">
      <AlertTriangle className="size-3.5" /> {msg}
    </span>
  )
}

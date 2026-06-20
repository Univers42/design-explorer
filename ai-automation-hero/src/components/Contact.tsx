import { useState, type FormEvent } from "react"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { BlurIn } from "./Reveal"
import { Triangle, Circle, Squiggle } from "./Shapes"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name"
    if (!values.email.trim()) e.email = "We need an email to reply"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks off"
    if (!values.message.trim()) e.message = "What can we automate for you?"
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field = (k: keyof typeof values) => ({
    value: values[k],
    onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [k]: ev.target.value }))
      if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
    },
  })

  return (
    <section id="contact" className="relative px-4 py-24 lg:px-8">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-purple p-1 mBorder mShadow-lg">
        <div className="relative grid gap-0 rounded-[1.75rem] bg-background md:grid-cols-2">
          {/* left pitch panel */}
          <div className="relative overflow-hidden bg-ink p-8 text-background md:rounded-l-[1.75rem] lg:p-10">
            <Triangle className="absolute -right-4 top-6 rotate-12 animate-wiggle" size={60} color="#ffd23f" />
            <Circle className="absolute bottom-8 right-8 animate-float" size={42} color="#ff5d9e" />
            <span className="inline-flex items-center gap-2 rounded-full bg-yellow px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-ink mBorder-2">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} /> Free call
            </span>
            <h2 className="relative mt-5 font-display text-4xl font-bold leading-[1.05]">
              Let's automate your{" "}
              <span className="relative inline-block text-yellow">
                busywork
                <Squiggle className="absolute -bottom-2 left-0 w-full" color="#2ec4b6" size={170} />
              </span>
            </h2>
            <p className="mt-4 max-w-sm font-semibold leading-relaxed text-background/80">
              Tell us about your workflows and we'll map your first three automations
              on a 20-minute call. No pitch deck, just a plan.
            </p>
            <ul className="mt-7 flex flex-col gap-3 font-bold">
              {["Personalised automation audit", "Live demo on your stack", "ROI estimate in writing"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-md bg-teal text-ink mBorder-2">
                    <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* right form panel */}
          <div className="p-8 lg:p-10">
            {sent ? (
              <BlurIn>
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <div className="grid h-20 w-20 place-items-center rounded-2xl bg-teal text-ink mBorder mShadow animate-float">
                    <CheckCircle2 className="h-10 w-10" strokeWidth={2.5} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-ink">You're in! 🎉</h3>
                  <p className="max-w-xs font-semibold text-muted-foreground">
                    Thanks {values.name.split(" ")[0] || "there"} — we'll email{" "}
                    <span className="font-bold text-ink">{values.email}</span> within one
                    business day to lock in your call.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      setValues({ name: "", email: "", message: "" })
                    }}
                    className="mPress mt-2 cursor-pointer rounded-xl bg-yellow px-5 py-2.5 font-extrabold text-ink mBorder-2 mShadow-sm"
                  >
                    Send another
                  </button>
                </div>
              </BlurIn>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="name" className="font-display text-base font-bold text-ink">
                    Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Ada Lovelace"
                    aria-invalid={!!errors.name}
                    className="h-12 rounded-xl border-[3px] border-ink bg-card px-4 text-base font-bold text-ink shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    {...field("name")}
                  />
                  {errors.name && <p className="font-mono text-xs font-bold text-destructive">{errors.name}</p>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="email" className="font-display text-base font-bold text-ink">
                    Work email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="ada@company.com"
                    aria-invalid={!!errors.email}
                    className="h-12 rounded-xl border-[3px] border-ink bg-card px-4 text-base font-bold text-ink shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    {...field("email")}
                  />
                  {errors.email && <p className="font-mono text-xs font-bold text-destructive">{errors.email}</p>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="message" className="font-display text-base font-bold text-ink">
                    What should we automate?
                  </Label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="We drown in support tickets every Monday…"
                    aria-invalid={!!errors.message}
                    className={cn(
                      "w-full resize-none rounded-xl border-[3px] border-ink bg-card px-4 py-3 text-base font-bold text-ink outline-none placeholder:text-muted-foreground/70 placeholder:font-semibold",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                    )}
                    {...field("message")}
                  />
                  {errors.message && <p className="font-mono text-xs font-bold text-destructive">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="mPress inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-pink px-6 py-3.5 text-base font-extrabold text-ink mBorder mShadow"
                >
                  Book my free call
                  <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

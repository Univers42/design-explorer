import { useState, type FormEvent } from "react"
import { Check, ArrowRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; brief?: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [values, setValues] = useState({ name: "", email: "", brief: "" })

  const validate = (): Errors => {
    const next: Errors = {}
    if (!values.name.trim()) next.name = "Tell us who we're talking to."
    if (!values.email.trim()) next.email = "We need an email to reply."
    else if (!EMAIL_RE.test(values.email)) next.email = "That email looks off."
    if (!values.brief.trim()) next.brief = "Give us a sentence to react to."
    return next
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  const set = (k: keyof typeof values) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  return (
    <section id="contact" className="scroll-mt-24 px-5 py-24 sm:px-8">
      <FadeUp className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-card p-8 md:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl [background:radial-gradient(circle,var(--neon-magenta),transparent_70%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full opacity-40 blur-3xl [background:radial-gradient(circle,var(--neon-cyan),transparent_70%)]"
          />

          <div className="relative grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="font-mono text-sm uppercase tracking-[0.2em] neon-cyan">
                // start a project
              </p>
              <h2 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-5xl">
                Let&rsquo;s build the
                <span className="text-gradient"> future</span>
              </h2>
              <p className="mt-4 max-w-md text-foreground/65">
                Tell us what you&rsquo;re launching. A.R.I.A drafts a first take
                within the hour, then a human follows up — usually same day.
              </p>
            </div>

            {sent ? (
              <div className="rounded-2xl border border-magenta/30 bg-white/5 p-8">
                <div className="grid size-12 place-items-center rounded-full bg-magenta/15 text-magenta">
                  <Check className="size-6" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium">
                  Signal received
                </h3>
                <p className="mt-2 text-foreground/65">
                  Thanks, {values.name.split(" ")[0] || "friend"} — we&rsquo;ve
                  logged your brief. Watch your inbox.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", brief: "" })
                  }}
                  className="mt-6 cursor-pointer rounded-full border border-white/15 bg-white/5 px-5 py-2 font-mono text-sm uppercase tracking-wider transition-colors hover:border-cyan/50 hover:text-cyan"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="rf-name" className="text-foreground/70">
                    Name
                  </Label>
                  <Input
                    id="rf-name"
                    value={values.name}
                    onChange={set("name")}
                    aria-invalid={!!errors.name}
                    placeholder="Alex Chen"
                  />
                  {errors.name && (
                    <p className="font-mono text-xs text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rf-email" className="text-foreground/70">
                    Work email
                  </Label>
                  <Input
                    id="rf-email"
                    type="email"
                    value={values.email}
                    onChange={set("email")}
                    aria-invalid={!!errors.email}
                    placeholder="alex@studio.com"
                  />
                  {errors.email && (
                    <p className="font-mono text-xs text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rf-brief" className="text-foreground/70">
                    What are we building?
                  </Label>
                  <textarea
                    id="rf-brief"
                    value={values.brief}
                    onChange={set("brief")}
                    aria-invalid={!!errors.brief}
                    rows={3}
                    placeholder="A launch film for our new OS…"
                    className={cn(
                      "w-full rounded-md border bg-input/30 px-3 py-2 text-sm outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
                      errors.brief ? "border-destructive" : "border-input"
                    )}
                  />
                  {errors.brief && (
                    <p className="font-mono text-xs text-destructive">
                      {errors.brief}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-magenta px-5 py-3 font-mono text-sm uppercase tracking-wider text-primary-foreground transition-all hover:glow-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Transmit brief
                  <ArrowRight className="size-4" />
                </button>
                <p className="text-center font-mono text-xs text-foreground/45">
                  No spam · Reply within one business day
                </p>
              </form>
            )}
          </div>
        </div>
      </FadeUp>
    </section>
  )
}

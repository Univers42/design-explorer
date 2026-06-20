import { useState, type FormEvent } from "react"
import { Check, ArrowUpRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})

  const validate = (data: {
    name: string
    email: string
    message: string
  }): Errors => {
    const next: Errors = {}
    if (!data.name.trim()) next.name = "Please tell us your name."
    if (!EMAIL_RE.test(data.email)) next.email = "Enter a valid work email."
    if (data.message.trim().length < 10)
      next.message = "A little more detail helps (10+ characters)."
    return next
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
    }
    const next = validate(data)
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSent(true)
      form.reset()
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 px-5 py-24">
      <FadeUp className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-card p-8 md:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-50 blur-3xl [background:radial-gradient(circle,var(--g1),transparent_70%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full opacity-50 blur-3xl [background:radial-gradient(circle,var(--g3),transparent_70%)]"
          />

          <div className="relative grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Let's build your{" "}
                <span className="text-gradient-brand">reality</span>
              </h2>
              <p className="mt-4 max-w-md text-white/65">
                Book a free 15-minute call. Tell us where you want to go and
                we'll map the fastest path to get there.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-white/55">
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-g1" /> Reply within one business
                  day
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-g1" /> No pushy sales, ever
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-g1" /> NDA on request
                </li>
              </ul>
            </div>

            {sent ? (
              <div className="rounded-2xl border border-g2/30 bg-white/5 p-8">
                <div className="grid size-12 place-items-center rounded-full bg-g2/15 text-g1">
                  <Check className="size-6" />
                </div>
                <h3 className="mt-4 text-2xl font-semibold">Message sent</h3>
                <p className="mt-2 text-white/65">
                  Thanks — we'll be in touch shortly to schedule your call.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 cursor-pointer rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-g2/60"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="ga-name" className="text-white/70">
                    Name
                  </Label>
                  <Input
                    id="ga-name"
                    name="name"
                    placeholder="Alex Chen"
                    aria-invalid={!!errors.name}
                    className="bg-white/5"
                  />
                  {errors.name && (
                    <p className="text-xs text-destructive">{errors.name}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ga-email" className="text-white/70">
                    Work email
                  </Label>
                  <Input
                    id="ga-email"
                    name="email"
                    type="email"
                    placeholder="alex@studio.com"
                    aria-invalid={!!errors.email}
                    className="bg-white/5"
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive">{errors.email}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ga-message" className="text-white/70">
                    What are you building?
                  </Label>
                  <textarea
                    id="ga-message"
                    name="message"
                    rows={3}
                    placeholder="A short note about your project…"
                    aria-invalid={!!errors.message}
                    className={cn(
                      "w-full resize-none rounded-md border border-input bg-white/5 px-3 py-2 text-sm outline-none transition-[color,box-shadow] placeholder:text-muted-foreground",
                      "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
                      "aria-invalid:border-destructive aria-invalid:ring-destructive/20"
                    )}
                  />
                  {errors.message && (
                    <p className="text-xs text-destructive">{errors.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full brand-gradient py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  Book a 15-min call
                  <ArrowUpRight className="size-4" />
                </button>
                <p className="text-center text-xs text-white/45">
                  We'll never share your details.
                </p>
              </form>
            )}
          </div>
        </div>
      </FadeUp>
    </section>
  )
}

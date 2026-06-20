import { useState } from "react"
import { ArrowUpRight, CheckCircle2 } from "lucide-react"
import { Reveal } from "./Reveal"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Please tell us your name."
    if (!values.email.trim()) e.email = "An email is required."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email doesn't look right."
    if (!values.message.trim()) e.message = "Add a short message."
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field = (key: keyof typeof values) => ({
    value: values[key],
    onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [key]: ev.target.value }))
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
    },
  })

  return (
    <section id="contact" className="mx-auto max-w-[1400px] px-5 py-20 lg:px-16 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hero-btn-strong">
            Request a call
          </p>
          <h2 className="mt-3 max-w-md text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
            Ready to build your bioventure? Let&apos;s get in touch.
          </h2>
          <p className="mt-5 max-w-md text-sm text-muted-foreground">
            Tell us a little about your science and stage. A Bionova partner
            will reply within one business day to set up your intro call.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="text-2xl font-bold text-foreground/30">Headway</span>
            <span className="text-2xl font-bold text-foreground/30">
              brightline
            </span>
            <span className="text-2xl font-bold text-foreground/30">hazel</span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-[2rem] border border-border bg-white p-7 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.4)] lg:p-9">
            {sent ? (
              <div
                role="status"
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <CheckCircle2 className="size-14 text-hero-btn-strong" />
                <h3 className="mt-5 text-2xl font-semibold">
                  Thanks, {values.name.split(" ")[0] || "founder"}!
                </h3>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                  Your request is in. A partner will reach out to{" "}
                  <span className="font-medium text-foreground">
                    {values.email}
                  </span>{" "}
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", message: "" })
                  }}
                  className="mt-6 rounded-pill border-2 border-foreground px-5 py-2 text-sm font-semibold transition-colors hover:bg-foreground hover:text-white"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-semibold">
                    Full name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Ada Lovelace"
                    aria-invalid={!!errors.name}
                    {...field("name")}
                    className="h-11 rounded-xl"
                  />
                  {errors.name && (
                    <p className="text-xs font-medium text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold">
                    Work email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@bioventure.com"
                    aria-invalid={!!errors.email}
                    {...field("email")}
                    className="h-11 rounded-xl"
                  />
                  {errors.email && (
                    <p className="text-xs font-medium text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-semibold">
                    What are you building?
                  </Label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="A few lines on your science and stage…"
                    aria-invalid={!!errors.message}
                    {...field("message")}
                    className={cn(
                      "w-full rounded-xl border border-input bg-white px-3 py-2.5 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
                      errors.message && "border-destructive ring-destructive/20"
                    )}
                  />
                  {errors.message && (
                    <p className="text-xs font-medium text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-pill bg-hero-btn px-6 py-3.5 text-base font-semibold text-white shadow-[0_14px_34px_-12px_hsl(213_84%_62%/0.8)] transition-transform hover:scale-[1.02]"
                >
                  Request a call
                  <ArrowUpRight className="size-5" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

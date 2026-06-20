import { useState } from "react"
import { ArrowUpRight, Check } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { FadeUp } from "./FadeUp"
import { AuroraField } from "./AuroraField"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name."
    if (!values.email.trim()) e.email = "We need an email to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks off."
    if (values.message.trim().length < 10)
      e.message = "A little more detail helps (10+ chars)."
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field =
    (k: keyof typeof values) =>
    (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [k]: ev.target.value }))
      if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
    }

  return (
    <section id="reach" className="relative overflow-hidden py-28">
      <AuroraField className="opacity-70" />
      <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
        <div className="liquid-glass overflow-hidden rounded-[2rem] p-8 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-2">
            <FadeUp>
              <div>
                <p className="mb-3 text-sm tracking-[0.2em] text-aurora-cyan uppercase">
                  Reach Us
                </p>
                <h2 className="text-balance text-4xl leading-[1.02] sm:text-6xl">
                  Let&rsquo;s build something that{" "}
                  <span className="aurora-text">rises.</span>
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Tell us where you&rsquo;re headed. We reply to every serious
                  note within two working days — no funnels, no noise.
                </p>
                <a
                  href="mailto:hello@velorah.studio"
                  className="mt-6 inline-flex items-center gap-2 text-sm text-foreground transition-colors hover:text-aurora-cyan"
                >
                  hello@velorah.studio <ArrowUpRight className="size-4" />
                </a>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              {sent ? (
                <div
                  role="status"
                  className="flex h-full flex-col items-center justify-center rounded-3xl border border-aurora-green/40 bg-aurora-green/5 p-10 text-center"
                >
                  <div className="aurora-ribbon mb-4 flex size-14 items-center justify-center rounded-full">
                    <Check className="size-7 text-[#03142b]" />
                  </div>
                  <h3 className="text-3xl">Message received.</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Thank you, {values.name.split(" ")[0] || "friend"}. The studio
                    will be in touch soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      setValues({ name: "", email: "", message: "" })
                    }}
                    className="glass-pill liquid-glass mt-6 cursor-pointer px-6 py-2.5 text-sm text-foreground transition-transform hover:scale-[1.03]"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                  <Field
                    id="name"
                    label="Name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={field("name")}
                    error={errors.name}
                  />
                  <Field
                    id="email"
                    label="Email"
                    type="email"
                    placeholder="you@studio.com"
                    value={values.email}
                    onChange={field("email")}
                    error={errors.email}
                  />
                  <div>
                    <Label htmlFor="message" className="mb-2 text-muted-foreground">
                      Project
                    </Label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="What are you dreaming up?"
                      value={values.message}
                      onChange={field("message")}
                      aria-invalid={!!errors.message}
                      className={cn(
                        "w-full resize-none rounded-2xl border border-input bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition-[color,box-shadow] placeholder:text-muted-foreground/70",
                        "focus-visible:border-aurora-cyan focus-visible:ring-[3px] focus-visible:ring-aurora-cyan/30",
                        errors.message && "border-aurora-magenta"
                      )}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-aurora-magenta">
                        {errors.message}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="aurora-ribbon glass-pill inline-flex w-full cursor-pointer items-center justify-center gap-2 px-6 py-4 text-sm font-medium text-[#03142b] transition-transform hover:scale-[1.02]"
                  >
                    Begin Journey <ArrowUpRight className="size-4" />
                  </button>
                </form>
              )}
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  error,
  ...props
}: {
  id: string
  label: string
  error?: string
} & React.ComponentProps<"input">) {
  return (
    <div>
      <Label htmlFor={id} className="mb-2 text-muted-foreground">
        {label}
      </Label>
      <Input
        id={id}
        aria-invalid={!!error}
        className={cn(
          "h-11 rounded-2xl bg-white/[0.03] px-4 text-foreground focus-visible:border-aurora-cyan focus-visible:ring-aurora-cyan/30",
          error && "border-aurora-magenta"
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-aurora-magenta">{error}</p>}
    </div>
  )
}

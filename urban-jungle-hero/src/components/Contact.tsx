import { useState, type FormEvent } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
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
    if (!values.name.trim()) e.name = "Tell us who's asking."
    if (!values.email.trim()) e.email = "We need somewhere to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email doesn't look right."
    if (values.message.trim().length < 10)
      e.message = "A little more detail helps (10+ characters)."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
      setValues({ name: "", email: "", message: "" })
    }
  }

  const set = (k: keyof typeof values) => (v: string) => {
    setValues((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }))
  }

  return (
    <section id="contact" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-neon">
              Start a project
            </p>
            <h2 className="font-serif text-3xl leading-tight text-fg sm:text-5xl">
              Let's turn your block into a jungle.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-fg-dim">
              Send us the site, the dream, or just a question. A living-systems
              lead replies within two working days.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="ink-panel mt-12 rounded-3xl p-8 sm:p-10">
            {sent ? (
              <div
                role="status"
                className="flex flex-col items-center gap-4 py-10 text-center"
              >
                <span className="grid size-16 place-items-center rounded-full bg-neon/10 text-neon glow-box">
                  <CheckCircle2 className="size-8" />
                </span>
                <h3 className="text-2xl font-bold text-fg">Message received.</h3>
                <p className="max-w-sm text-sm text-fg-dim">
                  Thank you — your seed is planted. We'll be in touch shortly to
                  start growing.
                </p>
                <Button
                  onClick={() => setSent(false)}
                  className="mt-2 cursor-pointer rounded-full border border-hairline bg-black text-fg hover:border-neon/60 hover:text-neon"
                >
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    id="name"
                    label="Your name"
                    value={values.name}
                    onChange={set("name")}
                    error={errors.name}
                    placeholder="Ada Greenfield"
                  />
                  <Field
                    id="email"
                    label="Email"
                    type="email"
                    value={values.email}
                    onChange={set("email")}
                    error={errors.email}
                    placeholder="you@studio.com"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="message" className="text-fg-dim">
                    Tell us about the site
                  </Label>
                  <textarea
                    id="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => set("message")(e.target.value)}
                    aria-invalid={!!errors.message}
                    placeholder="A 1970s parking deck downtown we'd love to rewild…"
                    className={cn(
                      "w-full rounded-xl border border-input bg-black/40 px-4 py-3 text-sm text-fg outline-none transition-[color,box-shadow] placeholder:text-muted-foreground",
                      "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40",
                      errors.message &&
                        "border-destructive ring-2 ring-destructive/30"
                    )}
                  />
                  {errors.message && (
                    <p className="text-xs text-destructive">{errors.message}</p>
                  )}
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="glow-box mt-2 w-full cursor-pointer rounded-full bg-neon text-base font-bold text-[#00120a] hover:bg-neon-2"
                >
                  <Send className="size-4" /> Plant the seed
                </Button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  type?: string
  placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id} className="text-fg-dim">
        {label}
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        placeholder={placeholder}
        className={cn(
          "h-11 rounded-xl bg-black/40 text-fg",
          error && "border-destructive ring-2 ring-destructive/30"
        )}
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

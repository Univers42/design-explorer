import { useState } from "react"
import { Check, Send, AlertCircle } from "lucide-react"
import { FadeIn } from "./FadeIn"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

const PROJECT_TYPES = ["Product model", "Interactive preview", "Configurator", "Render film"]

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", type: PROJECT_TYPES[0], message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Tell me your name."
    if (!form.email.trim()) e.email = "An email so I can reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "That email looks off."
    if (form.message.trim().length < 10) e.message = "A few more words about the product."
    return e
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length === 0) {
      setSent(true)
    }
  }

  function update(k: keyof typeof form, v: string) {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k as keyof Errors]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  return (
    <section id="contact" className="relative bg-stage py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <FadeIn>
            <p className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-ink-dim">
              <span className="h-px w-10 bg-line-strong" /> Contact
            </p>
            <h2 className="silver-text-soft mt-6 text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
              Have a product
              <br /> worth spinning?
            </h2>
            <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-ink-dim">
              Tell me what you&apos;re building and how people should experience it.
              I reply to every brief within two working days.
            </p>
            <div className="mt-10 space-y-3 text-sm text-ink-dim">
              <a
                href="mailto:hello@jack3d.studio"
                className="block w-fit transition-colors hover:text-ink"
              >
                hello@jack3d.studio
              </a>
              <p>Lisbon · working worldwide</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="panel-edge rounded-stage bg-stage-2 p-6 sm:p-8">
              {sent ? (
                <div
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  role="status"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-full border border-silver-hi/40 bg-panel">
                    <Check className="h-7 w-7 text-silver-hi" strokeWidth={2.5} />
                  </span>
                  <h3 className="silver-text mt-6 text-2xl font-bold">Brief received</h3>
                  <p className="mt-3 max-w-xs font-light text-ink-dim">
                    Thanks, {form.name.split(" ")[0] || "friend"} — I&apos;ll be in
                    touch about <span className="text-ink">{form.type.toLowerCase()}</span> soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      setForm({ name: "", email: "", type: PROJECT_TYPES[0], message: "" })
                    }}
                    className="mt-8 cursor-pointer rounded-full border border-line-strong px-5 py-2.5 text-sm uppercase tracking-wider text-ink transition-colors hover:border-silver-hi/60 hover:bg-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-hi"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                  <Field id="name" label="Name" error={errors.name}>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Jane Maker"
                      aria-invalid={!!errors.name}
                      className="h-11 rounded-xl border-line bg-stage text-ink placeholder:text-ink-dim/60 focus-visible:border-silver-hi/60 focus-visible:ring-silver-hi/30"
                    />
                  </Field>

                  <Field id="email" label="Email" error={errors.email}>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="you@studio.com"
                      aria-invalid={!!errors.email}
                      className="h-11 rounded-xl border-line bg-stage text-ink placeholder:text-ink-dim/60 focus-visible:border-silver-hi/60 focus-visible:ring-silver-hi/30"
                    />
                  </Field>

                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wider text-ink-dim">
                      Project type
                    </Label>
                    <div className="flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => update("type", t)}
                          className={cn(
                            "cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-hi",
                            form.type === t
                              ? "border-silver-hi/60 bg-panel text-ink"
                              : "border-line bg-stage text-ink-dim hover:border-line-strong hover:text-ink"
                          )}
                          aria-pressed={form.type === t}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Field id="message" label="About the product" error={errors.message}>
                    <textarea
                      id="message"
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      rows={4}
                      placeholder="What is it, who is it for, and how should people interact with it?"
                      aria-invalid={!!errors.message}
                      className={cn(
                        "w-full resize-none rounded-xl border border-line bg-stage px-3 py-2.5 text-sm text-ink outline-none transition-[color,box-shadow] placeholder:text-ink-dim/60 focus-visible:border-silver-hi/60 focus-visible:ring-[3px] focus-visible:ring-silver-hi/30",
                        errors.message && "border-red-500/60"
                      )}
                    />
                  </Field>

                  <button
                    type="submit"
                    className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-silver-hi px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-stage transition-all duration-200 hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-hi focus-visible:ring-offset-2 focus-visible:ring-offset-stage"
                  >
                    Send the brief
                    <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-xs uppercase tracking-wider text-ink-dim">
        {label}
      </Label>
      {children}
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      )}
    </div>
  )
}

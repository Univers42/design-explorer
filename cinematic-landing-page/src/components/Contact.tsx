import { useState } from "react"
import { CheckCircle2, ArrowRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import FadeUp from "./FadeUp"

type Errors = { name?: string; email?: string; project?: string }

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", project: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Tell us who's directing."
    if (!form.email.trim()) e.email = "We need an email to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "That email doesn't look right."
    if (!form.project.trim()) e.project = "A line about your project helps."
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field =
    "border-input bg-surface-2 text-foreground placeholder:text-muted-foreground/70 focus-visible:border-gold focus-visible:ring-gold/40"

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-black py-24 sm:py-32"
    >
      <div
        className="ambient ambient-gold"
        style={{ width: "50vw", height: "50vw", bottom: "-20%", left: "-10%" }}
      />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <FadeUp>
          <div className="oled-card top-sheen overflow-hidden p-8 sm:p-10">
            {!sent ? (
              <>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-gold glow-gold">
                  Request access
                </p>
                <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-cinema sm:text-4xl">
                  Get a key to the dark room.
                </h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  Tell us what you're shooting. We'll send an invite to the
                  OLED-native beta.
                </p>

                <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="name" className="mb-2 text-muted-foreground">
                        Name
                      </Label>
                      <Input
                        id="name"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Ada Director"
                        className={field}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-destructive">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="email" className="mb-2 text-muted-foreground">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="ada@studio.com"
                        className={field}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-destructive">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="project" className="mb-2 text-muted-foreground">
                      Project
                    </Label>
                    <textarea
                      id="project"
                      rows={3}
                      value={form.project}
                      onChange={(e) =>
                        setForm({ ...form, project: e.target.value })
                      }
                      placeholder="A 30-second teaser, graded for OLED, shipping next month…"
                      className={`w-full resize-none rounded-md border border-input bg-surface-2 px-3 py-2 text-sm text-foreground outline-none transition-[color,box-shadow] placeholder:text-muted-foreground/70 focus-visible:border-gold focus-visible:ring-[3px] focus-visible:ring-gold/40 ${
                        errors.project ? "border-destructive" : ""
                      }`}
                      aria-invalid={!!errors.project}
                    />
                    {errors.project && (
                      <p className="mt-1.5 text-xs text-destructive">
                        {errors.project}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="ring-glow-gold group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    Request my invite
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex flex-col items-center py-10 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-surface-2 ring-glow-gold">
                  <CheckCircle2 className="size-8 text-gold" />
                </span>
                <h2 className="mt-6 font-serif text-3xl text-cinema">
                  You're on the list.
                </h2>
                <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                  Thanks, {form.name.split(" ")[0] || "director"}. We'll email{" "}
                  <span className="text-foreground">{form.email}</span> with your
                  dark-room key shortly.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setForm({ name: "", email: "", project: "" })
                  }}
                  className="mt-7 cursor-pointer rounded-md border border-border bg-surface-2 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-white/25"
                >
                  Send another
                </button>
              </div>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

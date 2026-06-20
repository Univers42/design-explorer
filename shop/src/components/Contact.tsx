import { useState } from "react"
import { Check, Send, Sprout } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Reveal } from "./Reveal"
import { Daisy } from "./Daisy"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us who's writing."
    if (!values.email.trim()) e.email = "We need somewhere to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks a little wild — check it?"
    if (!values.message.trim()) e.message = "Add a note so we can help."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (validate()) setSent(true)
  }

  const set = (k: keyof typeof values) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-forest/15 bg-forest p-7 text-petal bloom-shadow sm:p-12">
          <Daisy className="anim-drift pointer-events-none absolute -right-10 -top-10 h-44 w-44 opacity-25" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-pollen">
                <Sprout className="h-4 w-4" />
                Join the field notes
              </p>
              <h2 className="font-display text-[clamp(1.9rem,4.5vw,3rem)] font-medium text-petal">
                Get first pick of each wild harvest.
              </h2>
              <p className="mt-4 max-w-sm text-petal/75">
                Drop us a line for bespoke blends, wholesale, or just to say
                hello. We answer every message by hand — usually within a day.
              </p>
              <div className="mt-8 flex items-center gap-3">
                <Daisy className="anim-spin-slow h-12 w-12" />
                <div className="text-sm text-petal/70">
                  <p className="font-semibold text-petal">hello@wilddaisy.co</p>
                  <p>The Old Meadow, Somerset</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center rounded-[1.75rem] border border-pollen/40 bg-petal/[0.08] p-10 text-center backdrop-blur-sm">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-pollen text-bark anim-breathe">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-petal">
                    Planted!
                  </h3>
                  <p className="mt-2 max-w-xs text-petal/75">
                    Thanks, {values.name.split(" ")[0] || "friend"} — your note
                    is on its way to the field. We'll be in touch soon.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setValues({ name: "", email: "", message: "" })
                    }}
                    className="mt-6 rounded-full border border-petal/40 px-5 py-2 text-sm font-semibold text-petal transition-colors hover:bg-petal/10 cursor-pointer"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  noValidate
                  className="space-y-4 rounded-[1.75rem] border border-petal/12 bg-petal/[0.06] p-6 backdrop-blur-sm sm:p-7"
                >
                  <div>
                    <Label htmlFor="name" className="mb-1.5 text-petal/85">
                      Name
                    </Label>
                    <Input
                      id="name"
                      value={values.name}
                      onChange={set("name")}
                      placeholder="Daisy Fielding"
                      aria-invalid={!!errors.name}
                      className="h-11 rounded-xl border-petal/25 bg-petal text-bark placeholder:text-bark/40"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-pollen">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="email" className="mb-1.5 text-petal/85">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={values.email}
                      onChange={set("email")}
                      placeholder="you@meadow.co"
                      aria-invalid={!!errors.email}
                      className="h-11 rounded-xl border-petal/25 bg-petal text-bark placeholder:text-bark/40"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-pollen">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="message" className="mb-1.5 text-petal/85">
                      Message
                    </Label>
                    <textarea
                      id="message"
                      value={values.message}
                      onChange={set("message")}
                      placeholder="Tell us what you're looking for…"
                      rows={4}
                      aria-invalid={!!errors.message}
                      className={cn(
                        "w-full rounded-xl border border-petal/25 bg-petal px-3 py-2.5 text-base text-bark outline-none transition-all placeholder:text-bark/40",
                        "focus-visible:ring-[3px] focus-visible:ring-pollen/50",
                        errors.message && "border-pollen"
                      )}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-pollen">{errors.message}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-pollen px-6 py-3.5 text-base font-semibold text-bark shadow-bloom transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    Send to the field
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

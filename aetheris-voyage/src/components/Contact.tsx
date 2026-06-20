import { useState, type FormEvent } from "react"
import { Check, Send } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { JOURNEYS } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; roll?: string }

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", roll: "", note: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Tell us who's travelling."
    if (!form.email.trim()) e.email = "We need an address to reply to."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "That email looks a little over-exposed."
    if (!form.roll) e.roll = "Pick a roll to start from."
    return e
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const set = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k as keyof Errors])
      setErrors((p) => ({ ...p, [k]: undefined }))
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-film px-5 py-24 text-cream sm:px-8 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="light-leak light-leak-anim pointer-events-none absolute inset-0 opacity-70"
      />
      <div className="relative mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <span className="date-stamp text-xs uppercase tracking-[0.2em]">
            ✉ Load a new roll
          </span>
          <h2 className="mt-3 font-display text-4xl leading-tight sm:text-6xl">
            Start your{" "}
            <span className="italic text-pink">exposure.</span>
          </h2>
          <p className="mt-4 max-w-md text-cream/75">
            Tell us a feeling, a season, or a single photograph. We'll frame a
            route around it and reply with a hand-drawn proposal — no obligation.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "A route director, not a call-centre",
              "Free draft itinerary within 24 hours",
              "Cancel any time before your roll is loaded",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-sm text-cream/80">
                <Check className="size-4 text-pink" strokeWidth={2.5} />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-frame border border-cream/15 bg-cream/[0.05] p-7 backdrop-blur-sm sm:p-9">
            {sent ? (
              <div className="flex flex-col items-center py-10 text-center">
                <span className="grid size-16 place-items-center rounded-full border border-pink/50 text-pink">
                  <Check className="size-8" strokeWidth={2} />
                </span>
                <h3 className="mt-5 font-display text-3xl">Roll loaded.</h3>
                <p className="mt-2 max-w-xs text-sm text-cream/75">
                  Thanks, {form.name.split(" ")[0] || "traveller"}. Your
                  proposal is developing — watch your inbox within a working day.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setForm({ name: "", email: "", roll: "", note: "" })
                  }}
                  className="mt-7 cursor-pointer rounded-frame border border-cream/30 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream transition-colors hover:bg-cream/10"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <div>
                  <Label
                    htmlFor="name"
                    className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/70"
                  >
                    Your name
                  </Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Vivian Maier"
                    aria-invalid={!!errors.name}
                    className="rounded-frame border-cream/20 bg-film-deep/60 text-cream placeholder:text-cream/35"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wide text-pink">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <Label
                    htmlFor="email"
                    className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/70"
                  >
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="you@darkroom.co"
                    aria-invalid={!!errors.email}
                    className="rounded-frame border-cream/20 bg-film-deep/60 text-cream placeholder:text-cream/35"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wide text-pink">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <Label
                    htmlFor="roll"
                    className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/70"
                  >
                    Starting roll
                  </Label>
                  <select
                    id="roll"
                    value={form.roll}
                    onChange={(e) => set("roll", e.target.value)}
                    aria-invalid={!!errors.roll}
                    className={cn(
                      "h-9 w-full cursor-pointer rounded-frame border border-cream/20 bg-film-deep/60 px-3 text-sm text-cream outline-none transition-colors focus-visible:border-pink",
                      !form.roll && "text-cream/35"
                    )}
                  >
                    <option value="" className="text-ink">
                      Choose a journey…
                    </option>
                    {JOURNEYS.map((j) => (
                      <option key={j.id} value={j.id} className="text-ink">
                        {j.title} — {j.place}
                      </option>
                    ))}
                    <option value="custom" className="text-ink">
                      Something else entirely
                    </option>
                  </select>
                  {errors.roll && (
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wide text-pink">
                      {errors.roll}
                    </p>
                  )}
                </div>

                <div>
                  <Label
                    htmlFor="note"
                    className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/70"
                  >
                    The feeling you're chasing{" "}
                    <span className="text-cream/35">(optional)</span>
                  </Label>
                  <textarea
                    id="note"
                    value={form.note}
                    onChange={(e) => set("note", e.target.value)}
                    rows={3}
                    placeholder="Golden hour, no plans, salt in the air…"
                    className="w-full resize-none rounded-frame border border-cream/20 bg-film-deep/60 px-3 py-2 text-sm text-cream outline-none transition-colors placeholder:text-cream/35 focus-visible:border-pink"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-frame bg-cream py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-ink shadow-film transition-transform hover:-translate-y-0.5"
                >
                  Develop my proposal
                  <Send className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

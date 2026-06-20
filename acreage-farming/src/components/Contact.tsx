import { useState, type FormEvent } from "react"
import { CheckCircle2, Sprout } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; acres?: string }

export function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [values, setValues] = useState({
    name: "",
    email: "",
    acres: "",
    note: "",
  })

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us who's farming."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "A valid email keeps us in touch."
    if (!values.acres.trim()) e.acres = "Roughly how many acres?"
    else if (Number.isNaN(Number(values.acres)) || Number(values.acres) <= 0)
      e.acres = "Use a number of acres."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const set = (k: keyof typeof values) => (ev: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }))
    if (errors[k as keyof Errors])
      setErrors((er) => ({ ...er, [k]: undefined }))
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-4 py-20 sm:px-6 lg:py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob absolute -left-24 top-10 size-96 bg-moss/15 blur-3xl animate-drift" />
        <div className="blob-2 absolute -right-24 bottom-0 size-96 bg-sky/20 blur-3xl animate-drift [animation-delay:-10s]" />
      </div>

      <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">
            Walk your fields
          </p>
          <h2 className="mt-3 font-serif text-4xl text-bark text-balance sm:text-5xl">
            Plant your first probes this season
          </h2>
          <p className="mt-4 max-w-md text-lg text-soil/85 text-pretty">
            Tell us a little about your ground and we'll send a starter kit plus
            a free field walk with an agronomist. No pressure, no payment until
            the soil convinces you.
          </p>
          <ul className="mt-7 space-y-3 text-[15px] text-soil">
            {[
              "Free on your first 25 acres",
              "Installed in a single morning",
              "Cancel any season, keep your data",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="grid size-5 place-items-center rounded-full bg-moss/15 text-leaf">
                  <Sprout className="size-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card-organic relative p-7 sm:p-8">
            {sent ? (
              <div
                role="status"
                className="flex min-h-[22rem] flex-col items-center justify-center text-center"
              >
                <span className="grid size-16 place-items-center rounded-full bg-moss/15 text-leaf">
                  <CheckCircle2 className="size-9" />
                </span>
                <h3 className="mt-5 font-serif text-2xl text-bark">
                  It's planted.
                </h3>
                <p className="mt-2 max-w-sm text-soil/85">
                  Thanks, {values.name.split(" ")[0] || "friend"} — your starter
                  kit is on its way and an agronomist will reach out within two
                  working days to set your field walk.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", acres: "", note: "" })
                  }}
                  className="mt-6 cursor-pointer rounded-full border border-earth/35 bg-paper px-5 py-2.5 text-sm font-semibold text-soil transition-colors hover:border-earth"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div className="grid gap-1.5">
                  <Label htmlFor="name" className="text-soil">
                    Your name
                  </Label>
                  <Input
                    id="name"
                    value={values.name}
                    onChange={set("name")}
                    placeholder="Rowan Fielding"
                    aria-invalid={!!errors.name}
                    className="rounded-xl border-input"
                  />
                  {errors.name && (
                    <p className="text-xs text-destructive">{errors.name}</p>
                  )}
                </div>

                <div className="grid gap-1.5">
                  <Label htmlFor="email" className="text-soil">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={set("email")}
                    placeholder="you@yourfarm.com"
                    aria-invalid={!!errors.email}
                    className="rounded-xl border-input"
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive">{errors.email}</p>
                  )}
                </div>

                <div className="grid gap-1.5">
                  <Label htmlFor="acres" className="text-soil">
                    Acres under your care
                  </Label>
                  <Input
                    id="acres"
                    inputMode="numeric"
                    value={values.acres}
                    onChange={set("acres")}
                    placeholder="120"
                    aria-invalid={!!errors.acres}
                    className="rounded-xl border-input"
                  />
                  {errors.acres && (
                    <p className="text-xs text-destructive">{errors.acres}</p>
                  )}
                </div>

                <div className="grid gap-1.5">
                  <Label htmlFor="note" className="text-soil">
                    What are you hoping to grow? (optional)
                  </Label>
                  <textarea
                    id="note"
                    value={values.note}
                    onChange={set("note")}
                    rows={3}
                    placeholder="Orchards, cover crops, less water…"
                    className={cn(
                      "w-full rounded-xl border border-input bg-white px-3 py-2 text-sm shadow-xs outline-none transition-[box-shadow] placeholder:text-muted-foreground",
                      "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40"
                    )}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-base font-semibold text-cream shadow-[0_16px_36px_-14px_rgba(30,86,49,0.85)] transition-all hover:bg-leaf active:scale-[0.98]"
                >
                  Send my starter kit
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  We tend your data like our own soil. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

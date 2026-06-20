import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, CheckCircle2, Plane } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = Partial<Record<"name" | "email" | "route", string>>

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", route: "", guests: "1-2" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Please tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email address."
    if (!form.route.trim()) e.route = "Where to? Add a route or city pair."
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const set = (k: keyof typeof form) => (ev: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [k]: ev.target.value }))
    if (errors[k as keyof Errors]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-24 text-white sm:py-28">
      <div className="absolute inset-0 grid-lines opacity-[0.07]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-sky/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sky-bright/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 md:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-sky-bright">
            Request a quote
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.7rem] md:leading-[1.1]">
            Tell us your trip.{" "}
            <span className="text-sky-bright">We'll have options in minutes.</span>
          </h2>
          <p className="mt-4 max-w-md text-base text-white/70">
            No obligation, no sales script. A real aviation advisor replies with
            live aircraft and all-in pricing for your exact route.
          </p>

          <ul className="mt-8 space-y-3 text-sm text-white/80">
            {["Instant live availability", "Flat, all-in quotes", "24/7 human concierge"].map(
              (t) => (
                <li key={t} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-sky-bright" />
                  {t}
                </li>
              )
            )}
          </ul>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[360px] flex-col items-center justify-center text-center"
              >
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-sky-bright/20 text-sky-bright">
                  <Plane className="h-8 w-8 -rotate-45" />
                </span>
                <h3 className="mt-6 text-2xl font-semibold">You're cleared for takeoff</h3>
                <p className="mt-3 max-w-sm text-sm text-white/70">
                  Thanks, {form.name.split(" ")[0] || "traveler"}. Your advisor is
                  pulling live options for{" "}
                  <span className="font-medium text-white">{form.route}</span> and will
                  email <span className="font-medium text-white">{form.email}</span>{" "}
                  shortly.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setForm({ name: "", email: "", route: "", guests: "1-2" })
                  }}
                  className="mt-7 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Plan another trip
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={onSubmit}
                noValidate
                className="space-y-5"
              >
                <div>
                  <Label htmlFor="name" className="text-white/80">
                    Full name
                  </Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Jordan Avery"
                    aria-invalid={!!errors.name}
                    className="mt-2 h-11 border-white/15 bg-white/10 text-white placeholder:text-white/40"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-300">{errors.name}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="email" className="text-white/80">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder="you@company.com"
                    aria-invalid={!!errors.email}
                    className="mt-2 h-11 border-white/15 bg-white/10 text-white placeholder:text-white/40"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-300">{errors.email}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="route" className="text-white/80">
                    Route or city pair
                  </Label>
                  <Input
                    id="route"
                    value={form.route}
                    onChange={set("route")}
                    placeholder="New York → Aspen"
                    aria-invalid={!!errors.route}
                    className="mt-2 h-11 border-white/15 bg-white/10 text-white placeholder:text-white/40"
                  />
                  {errors.route && (
                    <p className="mt-1.5 text-xs text-red-300">{errors.route}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="guests" className="text-white/80">
                    Guests
                  </Label>
                  <select
                    id="guests"
                    value={form.guests}
                    onChange={(e) => setForm((f) => ({ ...f, guests: e.target.value }))}
                    className="mt-2 h-11 w-full rounded-md border border-white/15 bg-white/10 px-3 text-sm text-white outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-sky-bright/40"
                  >
                    <option className="text-ink" value="1-2">1–2 guests</option>
                    <option className="text-ink" value="3-6">3–6 guests</option>
                    <option className="text-ink" value="7-12">7–12 guests</option>
                    <option className="text-ink" value="13-16">13–16 guests</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-sky-soft"
                >
                  Get my quote
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <p className="text-center text-xs text-white/50">
                  No spam. We reply within minutes during operating hours.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

import { useState } from "react"
import { motion } from "motion/react"
import { CheckCircle2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Tell us your name"
    if (!form.email.trim()) e.email = "We need an email"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "That email looks off"
    if (!form.message.trim()) e.message = "Say a little something"
    return e
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
      setForm({ name: "", email: "", message: "" })
    }
  }

  const field =
    "font-body w-full rounded-xl border-[3px] border-ink bg-white px-4 py-3 text-base text-ink placeholder:text-ink/45 shadow-[4px_4px_0_0_var(--color-ink)] focus:outline-none focus:-translate-y-0.5 transition-transform"

  return (
    <section
      id="community"
      className="snap-block relative scroll-mt-24 overflow-hidden border-y-[3px] border-ink bg-[var(--color-neon)] px-4 py-24 sm:px-6"
    >
      <div className="dotgrid pointer-events-none absolute inset-0 opacity-15" />
      <div id="contact" className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
        {/* copy */}
        <div>
          <span className="font-display mb-5 inline-block rounded-lg border-[3px] border-ink bg-white px-3 py-1 text-sm font-bold uppercase tracking-wide shadow-[4px_4px_0_0_var(--color-ink)]">
            Join the Community
          </span>
          <h2 className="font-display text-[clamp(2.2rem,5.5vw,3.6rem)] font-bold leading-[0.98] tracking-[-0.035em]">
            Start transforming data in minutes.
          </h2>
          <p className="mt-5 max-w-md text-lg font-medium leading-relaxed text-ink/75">
            Tell us about your data and we'll get you set up with a workspace, sample
            boards, and a human who actually answers.
          </p>
          <ul className="mt-7 flex flex-col gap-3">
            {["No credit card to start", "Live in under 5 minutes", "Cancel any time"].map((t) => (
              <li key={t} className="flex items-center gap-3 font-display text-lg font-bold">
                <span className="grid h-7 w-7 place-items-center rounded-md border-[3px] border-ink bg-white">
                  <CheckCircle2 className="h-4 w-4" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* form */}
        <div className="block-card p-7 sm:p-9">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-4 py-10 text-center"
            >
              <span className="grid h-16 w-16 place-items-center rounded-2xl border-[3px] border-ink bg-[var(--color-neon)] shadow-[5px_5px_0_0_var(--color-ink)]">
                <CheckCircle2 className="h-8 w-8" strokeWidth={2.5} />
              </span>
              <h3 className="font-display text-2xl font-bold">You're on the list!</h3>
              <p className="max-w-xs font-medium text-ink/70">
                We'll email your workspace invite shortly. Get those datasets ready.
              </p>
              <Button variant="ink" onClick={() => setSent(false)}>
                Send another
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col gap-4">
              <div>
                <label htmlFor="c-name" className="font-display mb-1.5 block text-sm font-bold">
                  Name
                </label>
                <input
                  id="c-name"
                  className={field}
                  placeholder="Ada Lovelace"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-1 text-sm font-bold text-[var(--color-pink)]">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="c-email" className="font-display mb-1.5 block text-sm font-bold">
                  Work email
                </label>
                <input
                  id="c-email"
                  type="email"
                  className={field}
                  placeholder="ada@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="mt-1 text-sm font-bold text-[var(--color-pink)]">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="c-msg" className="font-display mb-1.5 block text-sm font-bold">
                  What are you trying to figure out?
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  className={field}
                  placeholder="We want to understand why users churn after week one…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p className="mt-1 text-sm font-bold text-[var(--color-pink)]">{errors.message}</p>
                )}
              </div>

              <Button type="submit" variant="grape" size="lg" className="mt-1 w-full">
                <Send className="h-5 w-5" strokeWidth={2.5} />
                Get my workspace
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

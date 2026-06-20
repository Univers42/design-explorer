import { useState } from "react"
import { motion } from "motion/react"
import { CheckCircle2, Feather } from "lucide-react"

type Errors = { name?: string; email?: string; message?: string }

export function Correspond() {
  const [form, setForm] = useState({ name: "", email: "", house: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Pray, give us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "A valid address is required for our reply."
    if (form.message.trim().length < 10)
      e.message = "A line or two more, that we may serve you well."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (validate()) setSent(true)
  }

  const field =
    "leather-input w-full rounded-sm px-4 py-3 font-body text-[var(--fg)] transition"

  return (
    <section id="correspond" className="px-5 py-28 sm:px-8">
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="overline">Correspond</p>
          <h2 className="mt-4 font-heading text-[clamp(2rem,5vw,3.4rem)] font-medium leading-[1.05] text-[var(--fg)]">
            Request an <span className="brass-text italic">audience</span>
          </h2>
          <p className="dropcap mt-6 max-w-md font-body text-lg leading-relaxed text-[var(--muted-fg)]">
            Send word and the registrar will reply within a working day. Tell us of
            your house, the labour you wish entrusted, and where your hours are lost —
            and we shall propose a fitting tenure.
          </p>
          <div className="brass-rule my-8 w-full max-w-xs">
            <span className="font-label text-sm tracking-[0.4em]">✒</span>
          </div>
          <p className="font-label text-xs uppercase tracking-[0.18em] text-[var(--muted-fg)]">
            Office of the Registrar · est. MMXXVI
          </p>
        </div>

        <div className="oak-card rounded-sm p-7 sm:p-9">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center py-10 text-center"
            >
              <span className="wax-seal mb-6 flex h-16 w-16 items-center justify-center rounded-full">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <h3 className="font-heading text-3xl text-[var(--fg)]">Your letter is sealed.</h3>
              <p className="mt-3 max-w-sm font-body text-[var(--muted-fg)]">
                Thank you, {form.name.split(" ")[0] || "scholar"}. The registrar has
                received your correspondence and will reply to{" "}
                <span className="text-[var(--accent-brass)]">{form.email}</span> shortly.
              </p>
              <button
                onClick={() => {
                  setSent(false)
                  setForm({ name: "", email: "", house: "", message: "" })
                }}
                className="btn-ink mt-8 cursor-pointer rounded-md px-6 py-3 text-sm uppercase"
              >
                Write Another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block font-label text-[0.68rem] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                  Your name
                </label>
                <input
                  id="name"
                  className={field}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ada Lovelace"
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p className="mt-1.5 font-body text-sm italic text-[var(--accent-crimson)]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block font-label text-[0.68rem] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                  Address for reply
                </label>
                <input
                  id="email"
                  type="email"
                  className={field}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="ada@analytical.engine"
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <p className="mt-1.5 font-body text-sm italic text-[var(--accent-crimson)]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="house" className="mb-2 block font-label text-[0.68rem] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                  Your house <span className="lowercase tracking-normal text-[var(--muted-fg)]">(optional)</span>
                </label>
                <input
                  id="house"
                  className={field}
                  value={form.house}
                  onChange={(e) => setForm({ ...form, house: e.target.value })}
                  placeholder="Brightwell Institute"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block font-label text-[0.68rem] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                  The matter at hand
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className={field + " resize-none"}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Describe the labour you wish entrusted to the agent…"
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p className="mt-1.5 font-body text-sm italic text-[var(--accent-crimson)]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn-brass inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md px-6 py-4 text-sm uppercase"
              >
                <Feather className="h-4 w-4" />
                Seal & Send
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

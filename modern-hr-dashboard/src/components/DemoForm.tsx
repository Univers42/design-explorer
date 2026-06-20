import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Check, Sparkles } from "lucide-react"
import { Squish } from "./Squish"

type Errors = { name?: string; email?: string; company?: string }

export function DemoForm() {
  const [form, setForm] = useState({ name: "", email: "", company: "", size: "1-25" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Tell us your name"
    if (!form.email.trim()) e.email = "We need an email"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "That email looks off"
    if (!form.company.trim()) e.company = "Company name, please"
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field = (name: keyof typeof form, label: string, type = "text") => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold text-ink">{label}</span>
      <input
        type={type}
        value={form[name]}
        onChange={(e) => {
          setForm((f) => ({ ...f, [name]: e.target.value }))
          setErrors((er) => ({ ...er, [name]: undefined }))
        }}
        aria-invalid={!!errors[name as keyof Errors]}
        className={`w-full rounded-2xl bg-white/70 px-4 py-3 text-[15px] font-semibold text-ink outline-none transition
          shadow-[inset_3px_3px_8px_rgba(140,145,150,0.35),inset_-3px_-3px_8px_rgba(255,255,255,0.9)]
          placeholder:text-mist/70 focus:shadow-[inset_4px_4px_10px_rgba(140,145,150,0.4),inset_-4px_-4px_10px_rgba(255,255,255,0.95),0_0_0_3px_rgba(255,216,95,0.5)]
          ${errors[name as keyof Errors] ? "ring-2 ring-red-400/60" : ""}`}
        placeholder={label}
      />
      {errors[name as keyof Errors] && (
        <span className="mt-1 block text-xs font-bold text-red-500">
          {errors[name as keyof Errors]}
        </span>
      )}
    </label>
  )

  return (
    <section id="demo" className="relative px-4 sm:px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="clay rounded-[2.75rem] p-8 sm:p-12">
          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
              >
                <div className="text-center">
                  <span className="inline-flex items-center gap-2 jelly gloss rounded-full px-4 py-2 text-xs font-black text-ink">
                    <Sparkles className="h-3.5 w-3.5" /> Free 14-day trial
                  </span>
                  <h2 className="mt-5 text-balance text-4xl sm:text-5xl font-black tracking-tight text-ink">
                    Book your live demo
                  </h2>
                  <p className="mt-3 text-ink-soft">
                    See Talvex squish in real time. No card required.
                  </p>
                </div>

                <form onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2" noValidate>
                  {field("name", "Full name")}
                  {field("email", "Work email", "email")}
                  <div className="sm:col-span-2">{field("company", "Company")}</div>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-sm font-bold text-ink">Team size</span>
                    <div className="flex flex-wrap gap-2">
                      {["1-25", "26-100", "101-500", "500+"].map((s) => (
                        <Squish
                          key={s}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, size: s }))}
                          className={`rounded-full px-4 py-2.5 text-sm font-bold ${
                            form.size === s
                              ? "jelly-ink gloss text-white"
                              : "clay squish-deep text-ink-soft"
                          }`}
                        >
                          {s}
                        </Squish>
                      ))}
                    </div>
                  </label>

                  <Squish
                    type="submit"
                    className="jelly gloss sm:col-span-2 rounded-full px-8 py-4 text-base font-extrabold text-ink"
                  >
                    Squish to submit →
                  </Squish>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 14 }}
                className="py-10 text-center"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.1 }}
                  className="mx-auto grid h-20 w-20 place-items-center rounded-full jelly gloss"
                >
                  <Check className="h-9 w-9 text-ink" strokeWidth={3} />
                </motion.span>
                <h2 className="mt-6 text-3xl sm:text-4xl font-black text-ink">
                  You're in, {form.name.split(" ")[0] || "friend"}!
                </h2>
                <p className="mx-auto mt-3 max-w-md text-ink-soft">
                  We sent a confirmation to{" "}
                  <span className="font-bold text-ink">{form.email}</span>. Your team
                  ({form.size}) at <span className="font-bold text-ink">{form.company}</span> is
                  getting the squishy treatment.
                </p>
                <Squish
                  onClick={() => {
                    setSent(false)
                    setForm({ name: "", email: "", company: "", size: "1-25" })
                  }}
                  className="clay squish-deep mt-8 rounded-full px-6 py-3 text-sm font-bold text-ink-soft"
                >
                  Book another
                </Squish>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

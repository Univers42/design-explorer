import { useState } from "react"
import type { FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowUpRight, PartyPopper, Sparkles } from "lucide-react"
import { categories } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; venture?: string; category?: string }

export function Entry() {
  const [form, setForm] = useState({ name: "", email: "", venture: "", category: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Tell us your name."
    if (!form.email.trim()) e.email = "We need an email to reach you."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "That email looks off."
    if (!form.venture.trim()) e.venture = "What's your venture called?"
    if (!form.category) e.category = "Pick a category."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field =
    "clay-pressed w-full rounded-2xl bg-white/60 px-5 py-3.5 text-base font-500 text-clay-ink placeholder:text-clay-muted/70 outline-none focus:ring-2 focus:ring-clay-violet"

  return (
    <section id="entry" className="scroll-mt-28 px-3 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="clay relative overflow-hidden rounded-[44px] p-7 sm:p-12">
            <span
              className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full blur-2xl"
              style={{ background: "radial-gradient(circle,#f9a8d4,transparent 70%)", animation: "blob 16s ease-in-out infinite" }}
            />
            <div className="relative">
              <span className="text-xs font-700 uppercase tracking-[0.3em] text-clay-violet-deep">
                [ your entry ]
              </span>
              <h2 className="font-display mt-4 text-4xl font-700 leading-tight text-clay-ink sm:text-5xl">
                Send your venture <span className="text-gradient-clay">to orbit</span>
              </h2>

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                    className="mt-10 flex flex-col items-center gap-4 text-center"
                  >
                    <span
                      className="clay-chip flex h-20 w-20 items-center justify-center rounded-3xl text-white"
                      style={{ ["--c1" as string]: "#a7f3d0", ["--c2" as string]: "#6ee7b7" }}
                    >
                      <PartyPopper className="h-10 w-10" strokeWidth={2.2} />
                    </span>
                    <h3 className="font-display text-2xl font-700 text-clay-ink">
                      Entry received, {form.name.split(" ")[0] || "founder"}!
                    </h3>
                    <p className="max-w-sm text-sm font-500 text-clay-muted">
                      Your spot in <strong>{form.category}</strong> is locked in.
                      Watch your inbox at {form.email} for the next steps.
                    </p>
                    <button
                      onClick={() => {
                        setSent(false)
                        setForm({ name: "", email: "", venture: "", category: "" })
                      }}
                      className="clay squish mt-2 cursor-pointer rounded-2xl px-6 py-3 text-sm font-700 text-clay-ink"
                    >
                      Submit another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-8 flex flex-col gap-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-600 text-clay-ink">
                          Your name
                        </label>
                        <input
                          id="name"
                          className={field}
                          placeholder="Ada Lovelace"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          aria-invalid={!!errors.name}
                        />
                        {errors.name && <p className="mt-1.5 text-xs font-600 text-rose-500">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-600 text-clay-ink">
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          className={field}
                          placeholder="you@venture.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          aria-invalid={!!errors.email}
                        />
                        {errors.email && <p className="mt-1.5 text-xs font-600 text-rose-500">{errors.email}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="venture" className="mb-2 block text-sm font-600 text-clay-ink">
                        Venture name
                      </label>
                      <input
                        id="venture"
                        className={field}
                        placeholder="Comet Robotics"
                        value={form.venture}
                        onChange={(e) => setForm({ ...form, venture: e.target.value })}
                        aria-invalid={!!errors.venture}
                      />
                      {errors.venture && <p className="mt-1.5 text-xs font-600 text-rose-500">{errors.venture}</p>}
                    </div>

                    <div>
                      <span className="mb-2 block text-sm font-600 text-clay-ink">Category</span>
                      <div className="flex flex-wrap gap-2.5">
                        {categories.map((c) => {
                          const active = form.category === c.name
                          return (
                            <button
                              key={c.name}
                              type="button"
                              onClick={() => setForm({ ...form, category: c.name })}
                              className={cn(
                                "squish cursor-pointer rounded-2xl px-4 py-2.5 text-sm font-700 transition-all",
                                active ? "clay-btn" : "clay text-clay-ink"
                              )}
                            >
                              {c.name}
                            </button>
                          )
                        })}
                      </div>
                      {errors.category && <p className="mt-1.5 text-xs font-600 text-rose-500">{errors.category}</p>}
                    </div>

                    <button
                      type="submit"
                      className="clay-btn mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-3xl px-8 py-4 text-base font-700"
                    >
                      <Sparkles className="h-5 w-5" strokeWidth={2.4} />
                      Submit entry
                      <ArrowUpRight className="h-5 w-5" strokeWidth={2.6} />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

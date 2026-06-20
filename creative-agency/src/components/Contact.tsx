import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; brand?: string; message?: string }

const budgets = ["< 0.1 BTC", "0.1 - 0.5 BTC", "0.5 - 2 BTC", "2+ BTC"]

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", brand: "", budget: budgets[1], message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle")

  const validate = () => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Tell us who's calling."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email."
    if (!form.brand.trim()) e.brand = "What protocol are we growing?"
    if (form.message.trim().length < 12) e.message = "A few more words, please (12+)."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus("loading")
    setTimeout(() => setStatus("done"), 1100)
  }

  const set = (k: keyof typeof form) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: ev.target.value }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const field =
    "w-full rounded-xl border border-bitcoin/15 bg-ledger/70 px-4 py-3 text-sm text-white placeholder:text-fg-muted/70 outline-none transition-colors focus:border-bitcoin/60 focus:ring-2 focus:ring-bitcoin/20"

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-bitcoin">/ Open a vault</p>
          <h2 className="font-heading mt-4 text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.02] tracking-tight text-white">
            Let&apos;s mint your <span className="text-gradient-btc">growth thesis</span>.
          </h2>
          <p className="mt-4 max-w-md text-fg-muted">
            Drop your details. A growth pod reviews every brief within one block
            cycle and replies with a transaction-hashed proposal.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { k: "Finality", v: "< 72h" },
              { k: "Settlement", v: "On-chain" },
              { k: "Avg. ROAS", v: "6.8x" },
              { k: "Uptime", v: "99.98%" },
            ].map((s) => (
              <div key={s.k} className="glass rounded-2xl p-4">
                <p className="font-mono text-2xl font-bold text-gradient-btc">{s.v}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                  {s.k}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass relative overflow-hidden rounded-card p-6 shadow-[0_30px_90px_-34px_rgba(247,147,26,0.5)] sm:p-8">
          <AnimatePresence mode="wait">
            {status === "done" ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <div className="grid size-16 place-items-center rounded-full bg-bitcoin/15 text-bitcoin shadow-[0_0_40px_-6px_rgba(247,147,26,0.8)]">
                  <CheckCircle2 size={34} />
                </div>
                <h3 className="font-heading mt-5 text-2xl font-bold text-white">Brief staked.</h3>
                <p className="mt-2 max-w-xs text-sm text-fg-muted">
                  Your thesis is in the mempool. Confirmation lands in your inbox
                  within one block cycle.
                </p>
                <p className="font-mono mt-4 rounded-pill bg-ledger/70 px-3 py-1.5 text-[11px] text-gold">
                  tx: 0x{Math.random().toString(16).slice(2, 10)}â¦confirmed
                </p>
                <button
                  onClick={() => {
                    setStatus("idle")
                    setForm({ name: "", email: "", brand: "", budget: budgets[1], message: "" })
                  }}
                  className="mt-6 cursor-pointer rounded-pill border border-bitcoin/30 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-bitcoin/10"
                >
                  Submit another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={onSubmit}
                noValidate
                className="space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
                      Name
                    </label>
                    <input id="c-name" value={form.name} onChange={set("name")} placeholder="Satoshi N." className={cn(field, "mt-1.5", errors.name && "border-destructive")} />
                    {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
                      Email
                    </label>
                    <input id="c-email" type="email" value={form.email} onChange={set("email")} placeholder="you@protocol.xyz" className={cn(field, "mt-1.5", errors.email && "border-destructive")} />
                    {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="c-brand" className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
                    Protocol / brand
                  </label>
                  <input id="c-brand" value={form.brand} onChange={set("brand")} placeholder="e.g. Lumen DAO" className={cn(field, "mt-1.5", errors.brand && "border-destructive")} />
                  {errors.brand && <p className="mt-1 text-xs text-destructive">{errors.brand}</p>}
                </div>

                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Budget</span>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, budget: b }))}
                        className={cn(
                          "cursor-pointer rounded-pill border px-3 py-1.5 font-mono text-[11px] transition-colors",
                          form.budget === b
                            ? "border-bitcoin bg-bitcoin/15 text-bitcoin"
                            : "border-white/10 text-fg-muted hover:border-bitcoin/40"
                        )}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="c-msg" className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
                    Growth thesis
                  </label>
                  <textarea id="c-msg" rows={3} value={form.message} onChange={set("message")} placeholder="What are we compounding?" className={cn(field, "mt-1.5 resize-none", errors.message && "border-destructive")} />
                  {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btc-cta group flex w-full cursor-pointer items-center justify-center gap-2 rounded-pill px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-[0.1em] transition-transform hover:-translate-y-0.5 disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Broadcastingâ¦
                    </>
                  ) : (
                    <>
                      Stake brief <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

import { useState } from "react"
import { CheckCircle2, ArrowRight, AlertCircle } from "lucide-react"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; wallet?: string }

export function AccessForm() {
  const [form, setForm] = useState({ name: "", email: "", wallet: "", tier: "Deep Field" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (form.name.trim().length < 2) e.name = "Please enter your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email."
    if (form.wallet && !/^0x[a-fA-F0-9]{6,}$/.test(form.wallet.trim()))
      e.wallet = "Wallet must start with 0x."
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field = (
    name: keyof typeof form,
    label: string,
    placeholder: string,
    type = "text"
  ) => (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-[12px] font-600 uppercase tracking-wide text-muted">
        {label}
      </label>
      <input
        id={name}
        type={type}
        value={form[name]}
        placeholder={placeholder}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        aria-invalid={!!errors[name as keyof Errors]}
        className={cn(
          "h-11 w-full rounded-xl border bg-surface-2 px-3.5 text-sm text-ink outline-none transition-all placeholder:text-muted/70",
          errors[name as keyof Errors]
            ? "border-status-red ring-2 ring-status-red/20"
            : "border-line focus:border-brand focus:ring-2 focus:ring-brand/20"
        )}
      />
      {errors[name as keyof Errors] && (
        <p className="mt-1.5 flex items-center gap-1 text-[12px] font-600 text-status-red">
          <AlertCircle className="h-3.5 w-3.5" />
          {errors[name as keyof Errors]}
        </p>
      )}
    </div>
  )

  return (
    <section id="mint" className="border-t border-line bg-navy">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-20 lg:grid-cols-12 lg:py-24">
        {/* left pitch */}
        <div className="lg:col-span-5">
          <Reveal>
            <span className="font-mono text-[11px] font-600 uppercase tracking-[0.2em] text-brand-soft">
              Mint &amp; treasury access
            </span>
            <h2 className="mt-3 font-display text-[30px] font-700 leading-tight tracking-tight text-white sm:text-[40px]">
              Get the board-ready view.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/70">
              Reserve a mint slot and unlock the treasury dashboard — cohort
              analytics, CSV / print export, and a one-page summary refreshed
              daily. Mint is 92.3% complete.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                "Zero-fee native marketplace access",
                "Daily board-ready PDF + CSV export",
                "Traffic-light alerts on floor & liquidity",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-[14px] text-white/80">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-status-green" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* right form / success */}
        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <div className="rounded-[18px] border border-white/10 bg-surface p-6 shadow-float sm:p-8">
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-status-green-soft">
                    <CheckCircle2 className="h-8 w-8 text-status-green" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-700 text-ink">
                    Request received, {form.name.split(" ")[0] || "investor"}.
                  </h3>
                  <p className="mt-2 max-w-sm text-[14px] text-ink-2">
                    Your {form.tier} slot is reserved. We've sent the treasury
                    dashboard invite to {form.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      setForm({ name: "", email: "", wallet: "", tier: "Deep Field" })
                    }}
                    className="mt-6 rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm font-700 text-ink transition-colors hover:border-brand/40"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {field("name", "Full name", "Ada Lovelace")}
                    {field("email", "Work email", "ada@fund.xyz", "email")}
                  </div>
                  {field("wallet", "Wallet (optional)", "0x1a2b3c…")}

                  <div>
                    <label htmlFor="tier" className="mb-1.5 block text-[12px] font-600 uppercase tracking-wide text-muted">
                      Preferred tier
                    </label>
                    <select
                      id="tier"
                      value={form.tier}
                      onChange={(e) => setForm({ ...form, tier: e.target.value })}
                      className="h-11 w-full rounded-xl border border-line bg-surface-2 px-3.5 text-sm text-ink outline-none transition-all focus:border-brand focus:ring-2 focus:ring-brand/20"
                    >
                      {["Orbital Drift", "Deep Field", "Singularity"].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-700 text-white shadow-[0_10px_26px_rgba(30,79,255,0.4)] transition-all hover:bg-brand-ink"
                  >
                    Reserve mint &amp; request access
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="text-center text-[11.5px] text-muted">
                    No spam. We only contact you about your Orbis allocation.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

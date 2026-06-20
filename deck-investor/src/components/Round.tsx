import { useState } from "react"
import { motion } from "motion/react"
import { CheckCircle2, AlertTriangle } from "lucide-react"
import { ROUND, USE } from "@/data"
import { Eyebrow } from "./Shapes"
import { cn } from "@/lib/utils"

const USEBG: Record<string, string> = {
  red: "bg-red",
  blue: "bg-blue",
  yellow: "bg-yellow",
}
const USETXT: Record<string, string> = {
  red: "text-cream",
  blue: "text-cream",
  yellow: "text-ink",
}

type Errors = { name?: string; email?: string; firm?: string }

export function Round() {
  const [values, setValues] = useState({ name: "", email: "", firm: "", ticket: "", note: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const set = (k: string, v: string) => {
    setValues((s) => ({ ...s, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const validate = () => {
    const next: Errors = {}
    if (!values.name.trim()) next.name = "Required"
    if (!values.email.trim()) next.email = "Required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email"
    if (!values.firm.trim()) next.firm = "Required"
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) setSent(true)
  }

  return (
    <section id="round" className="border-b-2 border-ink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-5">
          <Eyebrow color="yellow">The Round</Eyebrow>
          <h2 className="max-w-4xl font-display text-[clamp(2.2rem,6vw,4.5rem)] font-black uppercase leading-[0.9]">
            Raising{" "}
            <span className="bg-yellow px-2 text-ink">$18M</span> Series B
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* LEFT: terms + use of funds */}
          <div className="flex flex-col gap-8">
            {/* Terms grid */}
            <div className="border-2 border-ink bg-cream shadow-hard">
              <div className="border-b-2 border-ink bg-ink px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-cream">
                Deal Terms
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2">
                {ROUND.map((r, i) => (
                  <div
                    key={r.k}
                    className={cn(
                      "px-5 py-4",
                      i % 2 === 0 ? "sm:border-r-2 sm:border-ink" : "",
                      i < ROUND.length - 2 ? "border-b-2 border-ink" : "",
                      i === ROUND.length - 2 ? "border-b-2 border-ink sm:border-b-0" : ""
                    )}
                  >
                    <dt className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink/55">
                      {r.k}
                    </dt>
                    <dd className="mt-1 font-display text-lg font-black uppercase">
                      {r.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Use of funds — stacked bar */}
            <div className="border-2 border-ink bg-cream shadow-hard">
              <div className="border-b-2 border-ink bg-red px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-cream">
                Use of Funds
              </div>
              <div className="p-5">
                <div className="flex h-12 w-full overflow-hidden border-2 border-ink">
                  {USE.map((u) => (
                    <motion.div
                      key={u.label}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${u.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7 }}
                      className={cn(
                        "flex items-center justify-center border-r-2 border-ink last:border-r-0 font-display text-sm font-black",
                        USEBG[u.color],
                        USETXT[u.color]
                      )}
                    >
                      {u.pct}%
                    </motion.div>
                  ))}
                </div>
                <ul className="mt-5 flex flex-col gap-3">
                  {USE.map((u) => (
                    <li key={u.label} className="flex items-center gap-3">
                      <span className={cn("h-4 w-4 border-2 border-ink", USEBG[u.color])} />
                      <span className="font-body text-sm font-semibold">{u.label}</span>
                      <span className="ml-auto font-mono text-sm font-bold">{u.pct}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* RIGHT: request access form */}
          <div className="border-2 border-ink bg-blue p-1 shadow-hard-lg">
            <div className="border-2 border-ink bg-cream p-6 sm:p-8">
              {!sent ? (
                <>
                  <h3 className="font-display text-3xl font-black uppercase leading-none">
                    Request the data room
                  </h3>
                  <p className="mt-3 font-body text-sm font-medium text-ink/70">
                    Accredited investors only. We'll send the full deck,
                    financial model, and reference list within one business day.
                  </p>

                  <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4" noValidate>
                    <Field
                      label="Name"
                      id="name"
                      value={values.name}
                      onChange={(v) => set("name", v)}
                      error={errors.name}
                      placeholder="Jane Investor"
                    />
                    <Field
                      label="Email"
                      id="email"
                      type="email"
                      value={values.email}
                      onChange={(v) => set("email", v)}
                      error={errors.email}
                      placeholder="jane@fund.com"
                    />
                    <Field
                      label="Firm"
                      id="firm"
                      value={values.firm}
                      onChange={(v) => set("firm", v)}
                      error={errors.firm}
                      placeholder="Sequoia, a16z, …"
                    />
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="ticket"
                        className="font-mono text-[11px] font-bold uppercase tracking-widest"
                      >
                        Target ticket (optional)
                      </label>
                      <select
                        id="ticket"
                        value={values.ticket}
                        onChange={(e) => set("ticket", e.target.value)}
                        className="border-2 border-ink bg-bg px-3 py-3 font-body text-sm font-medium outline-none focus:bg-cream"
                      >
                        <option value="">Select…</option>
                        <option>$250K – $1M</option>
                        <option>$1M – $3M</option>
                        <option>$3M – $8M (lead)</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="press mt-2 inline-flex items-center justify-center gap-2 border-2 border-ink bg-red px-6 py-4 font-mono text-sm font-bold uppercase tracking-widest text-cream shadow-hard"
                    >
                      Request access
                    </button>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-start gap-4 py-6"
                >
                  <span className="flex h-14 w-14 items-center justify-center border-2 border-ink bg-yellow shadow-hard-sm">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="font-display text-3xl font-black uppercase leading-none">
                    You're on the list
                  </h3>
                  <p className="font-body text-sm font-medium text-ink/70">
                    Thanks, {values.name.split(" ")[0] || "there"}. The FORMA data
                    room invite is on its way to{" "}
                    <strong className="break-all">{values.email}</strong>. Expect it
                    within one business day.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setValues({ name: "", email: "", firm: "", ticket: "", note: "" })
                    }}
                    className="press border-2 border-ink bg-cream px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest shadow-hard-sm"
                  >
                    Submit another
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  id,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
}: {
  label: string
  id: string
  value: string
  onChange: (v: string) => void
  error?: string
  placeholder?: string
  type?: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-mono text-[11px] font-bold uppercase tracking-widest"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={cn(
          "border-2 border-ink bg-bg px-3 py-3 font-body text-sm font-medium outline-none placeholder:text-ink/35 focus:bg-cream",
          error && "bg-red/10"
        )}
      />
      {error && (
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wide text-red">
          <AlertTriangle className="h-3.5 w-3.5" />
          {error}
        </span>
      )}
    </div>
  )
}

import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { ChevronDown, CheckCircle2, Satellite, Radar, Rocket } from "lucide-react"

const EASE = [0.22, 1, 0.36, 1] as const

const CAPS = [
  {
    icon: Satellite,
    title: "Constellation Design",
    body: "Orbit selection, coverage modelling and station-keeping budgets for LEO/MEO fleets.",
  },
  {
    icon: Radar,
    title: "Ground Segment",
    body: "Tracking, telemetry & command pipelines with sub-second tasking latency.",
  },
  {
    icon: Rocket,
    title: "Launch Integration",
    body: "Ride-share manifests, deployment sequencing and early-orbit commissioning.",
  },
]

export function Section2({ onGo }: { onGo: (i: number) => void }) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [brief, setBrief] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!name.trim()) next.name = "Call sign required"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Valid email required"
    if (brief.trim().length < 8) next.brief = "Tell us a little more (8+ chars)"
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <motion.section
      key="s2"
      initial={{ opacity: 0, y: 80, scale: 1.08, filter: "blur(14px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -80, scale: 0.95, filter: "blur(10px)" }}
      transition={{ duration: 0.9, ease: EASE }}
      className="relative flex h-full w-full flex-col items-center justify-center gap-8 overflow-y-auto px-6 py-24 sm:px-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.7, ease: EASE }}
        className="w-full max-w-6xl"
      >
        <p className="mb-4 font-mono text-[11px] uppercase tracking-widest-3 text-primary">
          Insights / 03 · Capabilities & Contact
        </p>
        <h2
          className="max-w-3xl text-3xl font-light leading-[1] text-glow sm:text-4xl lg:text-5xl"
          style={{ letterSpacing: "-2px" }}
        >
          Brief our engineers. We respond within one orbit.
        </h2>
      </motion.div>

      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_1fr]">
        {/* capability cards */}
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {CAPS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: EASE }}
              data-cursor="READ"
              className="hud-panel group rounded-xl p-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <c.icon className="size-6 text-primary" strokeWidth={1.5} />
              <h3 className="mt-3 text-base font-semibold">{c.title}</h3>
              <p className="mt-1.5 text-sm font-light leading-relaxed text-white/65">
                {c.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* contact form / success */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: EASE }}
          className="hud-panel rounded-2xl p-6 sm:p-8"
        >
          {sent ? (
            <div className="flex h-full min-h-56 flex-col items-center justify-center text-center">
              <CheckCircle2 className="size-12 text-primary text-glow" strokeWidth={1.4} />
              <h3 className="mt-4 text-xl font-medium">Transmission received</h3>
              <p className="mt-2 max-w-sm text-sm font-light text-white/65">
                Thanks, {name.split(" ")[0] || "Commander"}. An orbit engineer will
                make contact at {email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false)
                  setName("")
                  setEmail("")
                  setBrief("")
                  setErrors({})
                }}
                data-cursor="RESET"
                className="mt-6 rounded-full border border-white/35 px-6 py-2.5 text-xs font-semibold uppercase tracking-widest-2 outline-none transition-colors hover:border-primary hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col gap-4">
              <Field
                id="oe-name"
                label="Call sign"
                value={name}
                onChange={setName}
                error={errors.name}
                placeholder="Cmdr. Vega"
                autoComplete="name"
              />
              <Field
                id="oe-email"
                label="Comms channel (email)"
                type="email"
                value={email}
                onChange={setEmail}
                error={errors.email}
                placeholder="you@agency.space"
                autoComplete="email"
              />
              <div>
                <label
                  htmlFor="oe-brief"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest-2 text-white/70"
                >
                  Mission brief
                </label>
                <textarea
                  id="oe-brief"
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  rows={3}
                  placeholder="Constellation, ground segment, or launch support…"
                  aria-invalid={!!errors.brief}
                  className="w-full resize-none rounded-md border border-input bg-white/5 px-3 py-2 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 aria-[invalid=true]:border-destructive"
                />
                {errors.brief && (
                  <p className="mt-1 text-xs text-destructive">{errors.brief}</p>
                )}
              </div>
              <button
                type="submit"
                data-magnetic
                data-cursor="SEND"
                className="mt-1 rounded-full bg-primary px-7 py-3.5 text-xs font-semibold uppercase tracking-widest-2 text-primary-foreground outline-none transition-transform hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-ring"
              >
                Transmit Brief
              </button>
            </form>
          )}
        </motion.div>
      </div>

      {/* bottom bar */}
      <div className="absolute inset-x-6 bottom-7 flex items-center justify-between sm:inset-x-10">
        <button
          type="button"
          onClick={() => onGo(0)}
          data-cursor="BACK"
          className="flex items-center gap-2 text-xs uppercase tracking-widest-2 text-white/80 outline-none transition-colors hover:text-primary focus-visible:text-primary"
        >
          <ChevronDown className="size-4 rotate-180" />
          Back to top
        </button>
        <span className="font-mono text-[10px] uppercase tracking-widest-2 text-white/55">
          © {new Date().getFullYear()} Orbit Engineers
        </span>
      </div>
    </motion.section>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  autoComplete,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  type?: string
  placeholder?: string
  autoComplete?: string
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest-2 text-white/70"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        className="h-11 w-full rounded-md border border-input bg-white/5 px-3 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 aria-[invalid=true]:border-destructive"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  )
}

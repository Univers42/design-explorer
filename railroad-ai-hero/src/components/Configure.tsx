import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { ArrowUpRight, Check, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

const VARIANTS = [
  { id: "freight", label: "Freight", note: "Heavy haul corridors" },
  { id: "metro", label: "Metro", note: "High-frequency transit" },
  { id: "highspeed", label: "High-speed", note: "200+ km/h lines" },
]

type Status = "idle" | "submitting" | "done"

export function Configure() {
  const [variant, setVariant] = useState("metro")
  const [units, setUnits] = useState(12)
  const [email, setEmail] = useState("")
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState<Status>("idle")

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const showError = touched && !emailValid

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (!emailValid) return
    setStatus("submitting")
    setTimeout(() => setStatus("done"), 1100)
  }

  return (
    <section id="configure" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-10">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* copy */}
        <div className="flex flex-col justify-center">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-hotspot">
            / Configure & request
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Build your fleet, then put it in motion
          </h2>
          <p className="mt-4 max-w-md font-display text-lg text-ink-soft">
            Pick a variant, set your unit count, and our engineering team
            assembles a tailored preview package — delivered to your inbox in 24
            hours.
          </p>
          <div className="mt-8 flex items-center gap-6">
            <Stat value="24h" label="Quote turnaround" />
            <Stat value="6 wk" label="First deployment" />
            <Stat value="∞" label="OTA updates" />
          </div>
        </div>

        {/* form panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="preview-card p-7 sm:p-9"
        >
          {status === "done" ? (
            <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
              <div className="grid size-16 place-items-center rounded-full bg-hotspot text-white shadow-[0_16px_30px_-10px_rgba(59,130,246,0.8)]">
                <Check className="size-8" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-ink">
                Request received
              </h3>
              <p className="mt-2 max-w-sm font-display text-ink-soft">
                Your {units}-unit {VARIANTS.find((v) => v.id === variant)?.label}{" "}
                preview package is on its way to{" "}
                <span className="font-semibold text-ink">{email}</span>.
              </p>
              <button
                onClick={() => {
                  setStatus("idle")
                  setEmail("")
                  setTouched(false)
                }}
                className="mt-7 cursor-pointer rounded-full bg-canvas px-5 py-2.5 font-display font-semibold text-ink shadow-[4px_4px_10px_#c9ccd2,-4px_-4px_10px_#ffffff] transition-all hover:text-hotspot"
              >
                Configure another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-7">
              {/* variant selector */}
              <div>
                <label className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
                  Variant
                </label>
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {VARIANTS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVariant(v.id)}
                      aria-pressed={variant === v.id}
                      className={cn(
                        "cursor-pointer rounded-2xl px-3 py-3 text-left transition-all",
                        variant === v.id
                          ? "bg-ink text-white shadow-[0_10px_22px_-10px_rgba(20,28,45,0.8)]"
                          : "bg-canvas text-ink shadow-[inset_2px_2px_6px_#d2d5da,inset_-2px_-2px_6px_#ffffff] hover:text-hotspot"
                      )}
                    >
                      <span className="block font-display text-sm font-semibold">
                        {v.label}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block font-mono text-[10px] leading-tight",
                          variant === v.id ? "text-white/70" : "text-ink-soft"
                        )}
                      >
                        {v.note}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* units slider */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
                    Units
                  </label>
                  <span className="font-display text-lg font-bold text-ink">
                    {units}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={120}
                  value={units}
                  onChange={(e) => setUnits(Number(e.target.value))}
                  aria-label="Number of units"
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-canvas shadow-[inset_2px_2px_5px_#d2d5da,inset_-2px_-2px_5px_#ffffff] accent-[#3b82f6]"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[10px] text-ink-soft">
                  <span>1</span>
                  <span>120 units</span>
                </div>
              </div>

              {/* email */}
              <div>
                <label
                  htmlFor="email"
                  className="font-mono text-[11px] uppercase tracking-widest text-ink-soft"
                >
                  Work email
                </label>
                <div
                  className={cn(
                    "mt-3 flex items-center gap-2 rounded-full bg-canvas p-1.5 pl-5 shadow-[inset_3px_3px_7px_#d2d5da,inset_-3px_-3px_7px_#ffffff]",
                    showError && "ring-2 ring-red-400/70"
                  )}
                >
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => setTouched(true)}
                    placeholder="you@railops.com"
                    aria-invalid={showError}
                    className="min-w-0 flex-1 bg-transparent font-display text-ink outline-none placeholder:text-ink-soft/60"
                  />
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-ink px-5 py-2.5 font-display text-sm font-semibold text-white shadow-[0_8px_18px_-8px_rgba(20,28,45,0.9)] transition-transform hover:scale-[1.03] active:scale-95 disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" /> Sending
                      </>
                    ) : (
                      <>
                        Request <ArrowUpRight className="size-4" />
                      </>
                    )}
                  </button>
                </div>
                {showError && (
                  <p className="mt-2 font-mono text-[11px] text-red-500">
                    Please enter a valid work email.
                  </p>
                )}
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-3xl font-bold text-ink">{value}</p>
      <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
        {label}
      </p>
    </div>
  )
}

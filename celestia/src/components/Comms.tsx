import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { CheckCircle2, Radio, Send } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { SectionLabel } from "@/components/SectionLabel"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = { name?: string; email?: string; org?: string; msg?: string }

export function Comms() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [values, setValues] = useState({ name: "", email: "", org: "", msg: "" })

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Callsign required"
    if (!values.email.trim()) e.email = "Comms channel required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "Invalid channel format"
    if (!values.org.trim()) e.org = "Affiliation required"
    if (values.msg.trim().length < 10) e.msg = "Transmission too short (min 10)"
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const set = (k: keyof typeof values) => (val: string) => {
    setValues((v) => ({ ...v, [k]: val }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  return (
    <section id="comms" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <div className="hud-panel hud-bracket scanlines chamfer-lg relative grid gap-px overflow-hidden border border-line bg-line lg:grid-cols-5">
          {/* left brief panel */}
          <div className="hud-panel relative flex flex-col justify-between p-8 lg:col-span-2">
            <div>
              <SectionLabel index="06" title="OPEN CHANNEL" />
              <h2 className="font-display text-3xl font-extrabold leading-tight text-ink">
                Request <span className="text-hud glow-text-soft">uplink</span>{" "}
                access.
              </h2>
              <p className="mt-4 font-body text-sm leading-relaxed text-ink-dim">
                Transmit your mission parameters and our flight crew will open a
                secure channel within one orbital period.
              </p>
            </div>

            <div className="mt-10 space-y-3 font-mono text-[11px] tracking-[0.18em] text-ink-dim uppercase">
              <div className="flex items-center gap-2">
                <Radio className="size-3.5 text-hud anim-flicker" /> FREQ //
                2.4 GHz S-BAND
              </div>
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-hud anim-blink" />
                ENCRYPTION // AES-256 ACTIVE
              </div>
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-amber" />
                RESPONSE SLA // &lt; 90 MIN
              </div>
            </div>
          </div>

          {/* form / success */}
          <div className="hud-panel p-8 lg:col-span-3">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full min-h-[320px] flex-col items-center justify-center text-center"
              >
                <span className="relative grid size-16 place-items-center border border-hud text-hud chamfer glow-box-strong">
                  <CheckCircle2 className="size-8" />
                  <span className="absolute inset-0 rounded-full border border-hud anim-pulse-ring" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-extrabold tracking-wide text-hud glow-text uppercase">
                  Transmission Received
                </h3>
                <p className="mt-3 max-w-sm font-body text-sm text-ink-dim">
                  Channel logged, operator{" "}
                  <span className="text-ink">{values.name || "UNKNOWN"}</span>.
                  Stand by — flight crew will establish uplink shortly.
                </p>
                <Button
                  variant="outline"
                  className="mt-7"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", org: "", msg: "" })
                  }}
                >
                  New Transmission
                </Button>
              </motion.div>
            ) : (
              <FadeUp>
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      id="name"
                      label="CALLSIGN"
                      placeholder="A. Ridley"
                      value={values.name}
                      onChange={set("name")}
                      error={errors.name}
                    />
                    <Field
                      id="org"
                      label="AFFILIATION"
                      placeholder="Orbital Dynamics Inc."
                      value={values.org}
                      onChange={set("org")}
                      error={errors.org}
                    />
                  </div>
                  <Field
                    id="email"
                    type="email"
                    label="COMMS CHANNEL"
                    placeholder="operator@station.net"
                    value={values.email}
                    onChange={set("email")}
                    error={errors.email}
                  />
                  <div className="space-y-2">
                    <Label htmlFor="msg">TRANSMISSION</Label>
                    <textarea
                      id="msg"
                      rows={4}
                      value={values.msg}
                      onChange={(e) => set("msg")(e.target.value)}
                      placeholder="Describe your mission profile..."
                      aria-invalid={!!errors.msg}
                      className="w-full resize-none border border-line bg-void/60 px-3 py-2.5 font-mono text-sm text-ink outline-none transition-[color,box-shadow] placeholder:text-ink-dim/60 focus-visible:border-hud focus-visible:shadow-[0_0_14px_rgba(0,240,255,0.25)] aria-invalid:border-alert"
                    />
                    {errors.msg && <ErrorMsg>{errors.msg}</ErrorMsg>}
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Transmit <Send className="size-4" />
                  </Button>
                </form>
              </FadeUp>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
}: {
  id: string
  label: string
  type?: string
  placeholder?: string
  value: string
  onChange: (v: string) => void
  error?: string
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
      />
      {error && <ErrorMsg>{error}</ErrorMsg>}
    </div>
  )
}

function ErrorMsg({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.15em] text-alert uppercase">
      <span className="size-1.5 rounded-full bg-alert anim-blink" />
      {children}
    </p>
  )
}

import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { Terminal, CheckCircle2, Send } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { Corners, Eyebrow, Readout } from "@/components/HudBits"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; org?: string }

export function Deploy() {
  const [form, setForm] = useState({ name: "", email: "", org: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = () => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Operator handle required"
    if (!form.email.trim()) e.email = "Comms channel required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Invalid channel format"
    if (!form.org.trim()) e.org = "Unit designation required"
    return e
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const v = validate()
    setErrors(v)
    if (Object.keys(v).length === 0) setSent(true)
  }

  return (
    <section id="deploy" className="relative py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="hud-panel chamfer scanlines relative overflow-hidden">
          <Corners />
          {/* ambient glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan/15 blur-[100px]" />

          <div className="grid gap-0 lg:grid-cols-[1fr_1fr]">
            {/* left: pitch + telemetry */}
            <div className="border-b border-cyan/15 p-8 lg:border-b-0 lg:border-r">
              <Eyebrow marker="alert">DEPLOYMENT REQUEST · CH-07</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink">
                Request <span className="text-cyan text-glow">console access</span>
              </h2>
              <p className="mt-4 font-mono text-sm leading-relaxed text-muted">
                Transmit your details and an operator will provision a sandboxed
                NOVA//FORGE instance — usually within one orbital cycle.
              </p>

              <div className="mt-7 space-y-1">
                <Readout label="QUEUE POSITION" value="00:00:14" accent="lime" />
                <Readout label="ACTIVE NODES" value="142 / 160" accent="cyan" />
                <Readout label="RESPONSE SLA" value="< 24h" accent="amber" />
                <Readout label="ENCRYPTION" value="AES-256" />
              </div>

              <div className="mt-7 flex items-center gap-2 font-mono text-[0.7rem] text-faint">
                <Terminal className="h-4 w-4 text-cyan" />
                secure uplink established · ready to transmit
              </div>
            </div>

            {/* right: form / success */}
            <div className="p-8">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center text-center"
                >
                  <span className="grid h-16 w-16 place-items-center border border-lime/50 text-lime box-glow">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-wide text-lime text-glow">
                    TRANSMISSION RECEIVED
                  </h3>
                  <p className="mt-2 max-w-xs font-mono text-xs leading-relaxed text-muted">
                    Operator <span className="text-cyan">{form.name || "agent"}</span>,
                    your access request is queued. Confirmation routed to{" "}
                    <span className="text-cyan">{form.email}</span>.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6"
                    onClick={() => {
                      setSent(false)
                      setForm({ name: "", email: "", org: "" })
                    }}
                  >
                    New Request
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                  <Field
                    id="name"
                    label="OPERATOR HANDLE"
                    placeholder="cmdr_vega"
                    value={form.name}
                    onChange={set("name")}
                    error={errors.name}
                  />
                  <Field
                    id="email"
                    label="COMMS CHANNEL"
                    placeholder="operator@unit.io"
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    error={errors.email}
                  />
                  <Field
                    id="org"
                    label="UNIT DESIGNATION"
                    placeholder="Studio / org name"
                    value={form.org}
                    onChange={set("org")}
                    error={errors.org}
                  />
                  <Button type="submit" size="lg" className="w-full">
                    <Send className="h-4 w-4" /> Transmit Request
                  </Button>
                  <p className="text-center font-mono text-[0.62rem] tracking-wide text-faint">
                    By transmitting you accept the NOVA//FORGE operations protocol.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  error,
  ...props
}: {
  id: string
  label: string
  error?: string
} & React.ComponentProps<"input">) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-cyan/80"
      >
        {label}
      </label>
      <Input id={id} aria-invalid={!!error} {...props} />
      {error && (
        <p className={cn("mt-1.5 flex items-center gap-1.5 font-mono text-[0.65rem] text-alert text-glow-red")}>
          <span className="inline-block h-1 w-1 animate-blip bg-alert" /> {error}
        </p>
      )}
    </div>
  )
}

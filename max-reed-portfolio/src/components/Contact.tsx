import { useState, type FormEvent } from "react"
import { ArrowUpRight, CheckCircle2, Mail, Phone } from "lucide-react"
import { motion } from "motion/react"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "ENTER A CALLSIGN"
    if (!values.email.trim()) e.email = "EMAIL REQUIRED"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = "INVALID ADDRESS FORMAT"
    if (!values.message.trim()) e.message = "TRANSMISSION EMPTY"
    else if (values.message.trim().length < 10) e.message = "MIN 10 CHARS"
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
    }
  }

  const field = (key: keyof typeof values, label: string, type = "text") => (
    <div>
      <label
        htmlFor={key}
        className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim"
      >
        &gt; {label}
      </label>
      <input
        id={key}
        type={type}
        value={values[key]}
        onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
        aria-invalid={!!errors[key]}
        className={cn(
          "w-full border bg-void/60 px-4 py-3 chamfer-sm font-mono text-[13px] text-ink outline-none transition-all placeholder:text-ink-faint focus:border-cyan focus:box-glow-cyan",
          errors[key] ? "border-destructive" : "border-line",
        )}
        placeholder={`enter ${key}...`}
      />
      {errors[key] && (
        <p className="mt-1.5 font-mono text-[10px] tracking-[0.12em] text-destructive">
          ! {errors[key]}
        </p>
      )}
    </div>
  )

  return (
    <section id="contact" className="relative px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* left intel panel */}
          <FadeUp>
            <div className="hud scanlines relative h-full overflow-hidden border border-line bg-panel p-8 chamfer lg:p-10">
              <span className="font-mono text-[11px] tracking-[0.22em] text-magenta glow-magenta">
                // OPEN_CHANNEL
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl">
                LET&apos;S TEAM UP<br />
                <span className="text-cyan glow-cyan">TODAY</span>
                <span className="animate-blink text-magenta">_</span>
              </h2>
              <p className="mt-5 max-w-sm font-mono text-[13px] leading-[1.7] text-ink-dim">
                Got a system to ship, a product to sharpen, or a story to launch?
                Drop a transmission — I read every line.
              </p>

              <div className="mt-10 space-y-4 font-mono text-[13px]">
                <a
                  href="mailto:hi@maxreed.com"
                  className="flex items-center gap-3 text-ink transition-colors hover:text-cyan"
                >
                  <span className="flex h-9 w-9 items-center justify-center border border-cyan/40 chamfer-sm text-cyan">
                    <Mail className="h-4 w-4" />
                  </span>
                  hi@maxreed.com
                </a>
                <a
                  href="tel:+442078163"
                  className="flex items-center gap-3 text-ink transition-colors hover:text-cyan"
                >
                  <span className="flex h-9 w-9 items-center justify-center border border-cyan/40 chamfer-sm text-cyan">
                    <Phone className="h-4 w-4" />
                  </span>
                  +44 207 81 63
                </a>
              </div>
            </div>
          </FadeUp>

          {/* right form / success */}
          <FadeUp delay={0.1}>
            <div className="hud relative h-full overflow-hidden border border-cyan/25 bg-panel p-8 chamfer box-glow-cyan lg:p-10">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[360px] flex-col items-center justify-center text-center"
                >
                  <CheckCircle2 className="h-14 w-14 text-lime glow-lime" strokeWidth={1.5} />
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-lime glow-lime">
                    TRANSMISSION SENT
                  </h3>
                  <p className="mt-3 max-w-xs font-mono text-[13px] leading-[1.7] text-ink-dim">
                    Signal received, {values.name || "operator"}. I&apos;ll route a
                    reply to{" "}
                    <span className="text-cyan">{values.email}</span> within one
                    working day.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setValues({ name: "", email: "", message: "" })
                      setErrors({})
                    }}
                    className="mt-7 cursor-pointer border border-line-bright px-5 py-2.5 chamfer-sm font-mono text-[12px] tracking-[0.16em] text-ink transition-colors hover:border-cyan hover:text-cyan"
                  >
                    SEND ANOTHER
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between border-b border-line pb-3 font-mono text-[10px] tracking-[0.18em] text-ink-faint">
                    <span className="text-cyan">// NEW_TRANSMISSION</span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 animate-blink bg-lime" /> SECURE
                    </span>
                  </div>
                  {field("name", "callsign / name")}
                  {field("email", "return address / email", "email")}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim"
                    >
                      &gt; message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                      aria-invalid={!!errors.message}
                      className={cn(
                        "w-full resize-none border bg-void/60 px-4 py-3 chamfer-sm font-mono text-[13px] text-ink outline-none transition-all placeholder:text-ink-faint focus:border-cyan focus:box-glow-cyan",
                        errors.message ? "border-destructive" : "border-line",
                      )}
                      placeholder="describe the mission..."
                    />
                    {errors.message && (
                      <p className="mt-1.5 font-mono text-[10px] tracking-[0.12em] text-destructive">
                        ! {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-cyan bg-cyan px-6 py-3.5 chamfer font-mono text-[12px] font-bold tracking-[0.18em] text-[#04111a] transition-all hover:box-glow-cyan"
                  >
                    TRANSMIT
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

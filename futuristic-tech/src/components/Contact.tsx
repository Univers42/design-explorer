import { useState, type FormEvent } from "react"
import { Send, CheckCircle2, Radio } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; msg?: string }

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [msg, setMsg] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Operator handle required."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Valid comms address required."
    if (msg.trim().length < 8) e.msg = "Transmission too short (min 8 chars)."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
      setName("")
      setEmail("")
      setMsg("")
    }
  }

  const field =
    "w-full rounded-sm border border-neon-blue/40 bg-void/60 px-4 py-3 font-mono text-sm text-ink placeholder:text-ink-faint outline-none transition-colors focus:border-neon-cyan focus:shadow-[0_0_16px_rgba(21,240,255,0.35)]"

  return (
    <section id="comms" className="relative overflow-hidden border-t border-neon-pink/20 bg-deep/40 py-24">
      <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
        <FadeUp>
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-10 bg-neon-cyan shadow-[0_0_8px_rgba(21,240,255,0.8)]" />
            <span className="hud-label">05 // Open comms</span>
          </div>
          <h2 className="font-display text-3xl font-800 uppercase leading-tight text-ink sm:text-4xl">
            Request <span className="chrome-text">access</span> to the grid
          </h2>
          <p className="mt-5 max-w-md text-ink-dim">
            Series 9 ships in limited runs. Drop your handle and we'll beam back a
            clearance code the moment your slot opens.
          </p>
          <div className="mt-8 flex items-center gap-3 rounded-sm border border-neon-cyan/30 bg-void/50 px-4 py-3">
            <Radio className="h-5 w-5 text-neon-cyan pulse-dot" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-dim">
              Channel open // avg reply 4 min
            </span>
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="neon-panel rounded-md p-7">
            {sent ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 className="h-14 w-14 text-neon-cyan" style={{ filter: "drop-shadow(0 0 12px rgba(21,240,255,0.7))" }} />
                <h3 className="mt-5 font-display text-xl font-700 uppercase text-ink">
                  Transmission received
                </h3>
                <p className="mt-2 max-w-xs text-sm text-ink-dim">
                  Clearance request logged. Stand by — a code is inbound to your channel.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-7 cursor-pointer rounded-sm px-6 py-2.5 text-xs btn-ghost-neon"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div>
                  <label htmlFor="name" className="mb-1.5 block font-mono text-[0.68rem] uppercase tracking-[0.22em] text-ink-faint">
                    Operator handle
                  </label>
                  <input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="commander_jett"
                    className={cn(field, errors.name && "border-neon-pink/70")}
                  />
                  {errors.name && <p className="mt-1.5 font-mono text-xs text-neon-pink">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block font-mono text-[0.68rem] uppercase tracking-[0.22em] text-ink-faint">
                    Comms address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jett@grid.io"
                    className={cn(field, errors.email && "border-neon-pink/70")}
                  />
                  {errors.email && <p className="mt-1.5 font-mono text-xs text-neon-pink">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="msg" className="mb-1.5 block font-mono text-[0.68rem] uppercase tracking-[0.22em] text-ink-faint">
                    Transmission
                  </label>
                  <textarea
                    id="msg"
                    rows={4}
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    placeholder="Tell us what you're building on the grid…"
                    className={cn(field, "resize-none", errors.msg && "border-neon-pink/70")}
                  />
                  {errors.msg && <p className="mt-1.5 font-mono text-xs text-neon-pink">{errors.msg}</p>}
                </div>
                <button
                  type="submit"
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-xs btn-neon"
                >
                  Transmit request
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

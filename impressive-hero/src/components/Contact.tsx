import { useState } from "react"
import { Send, CheckCircle2, Radio } from "lucide-react"
import Reveal from "./Reveal"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export default function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!name.trim()) e.name = "Transmit a name."
    if (!email.trim()) e.email = "Transmit an email."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Signal malformed — check the address."
    if (!message.trim()) e.message = "What's the mission?"
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
    }
  }

  const fieldCls = (bad?: string) =>
    cn(
      "h-11 rounded-sm border bg-[#07051a] font-mono-rf text-sm text-foreground placeholder:text-muted-foreground/60",
      "focus-visible:ring-[3px] focus-visible:ring-cyan/40 focus-visible:border-cyan",
      bad ? "border-destructive" : "border-[rgba(0,240,255,0.25)]"
    )

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24 sm:px-6">
      <div className="pointer-events-none absolute inset-0 starfield opacity-25" />
      <div className="relative mx-auto max-w-3xl">
        <Reveal>
          <div className="rounded-md rf-panel glow-cyan crt-scanlines relative overflow-hidden p-7 sm:p-10">
            <p className="font-mono-rf text-[11px] uppercase tracking-[0.34em] text-pink">
              // 06 — Open Channel
            </p>
            <h2 className="mt-3 font-display text-3xl font-black uppercase leading-tight text-white sm:text-4xl">
              Start a <span className="neon-cyan">chat</span>.
            </h2>
            <p className="mt-3 font-mono-rf text-sm text-muted-foreground">
              Send a signal. A partner reads every transmission inside 48 hours.
            </p>

            {sent ? (
              <div className="mt-8 flex flex-col items-center gap-3 rounded-md border border-[rgba(0,240,255,0.3)] bg-[rgba(0,240,255,0.06)] py-12 text-center">
                <CheckCircle2 className="size-12 text-cyan" />
                <p className="font-display text-lg font-bold uppercase tracking-wide neon-cyan">
                  Signal received
                </p>
                <p className="max-w-sm font-mono-rf text-sm text-muted-foreground">
                  Transmission locked, {name.split(" ")[0] || "operator"}. We'll
                  beam back within 48 hours.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setName("")
                    setEmail("")
                    setMessage("")
                    setErrors({})
                  }}
                  className="mt-2 rounded-sm border border-[rgba(255,46,166,0.4)] px-5 py-2 font-mono-rf text-[11px] font-bold uppercase tracking-[0.2em] text-pink hover:bg-pink/10 cursor-pointer"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label
                      htmlFor="name"
                      className="font-mono-rf text-[10px] uppercase tracking-[0.22em] text-cyan"
                    >
                      Name
                    </Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ada Lovelace"
                      aria-invalid={!!errors.name}
                      className={fieldCls(errors.name)}
                    />
                    {errors.name && (
                      <p className="font-mono-rf text-[11px] text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="font-mono-rf text-[10px] uppercase tracking-[0.22em] text-cyan"
                    >
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ada@future.io"
                      aria-invalid={!!errors.email}
                      className={fieldCls(errors.email)}
                    />
                    {errors.email && (
                      <p className="font-mono-rf text-[11px] text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="message"
                    className="font-mono-rf text-[10px] uppercase tracking-[0.22em] text-cyan"
                  >
                    Mission Brief
                  </Label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What are you building toward 2049?"
                    rows={4}
                    aria-invalid={!!errors.message}
                    className={cn(
                      "w-full rounded-sm border bg-[#07051a] px-3 py-2 font-mono-rf text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-[box-shadow,border] focus-visible:ring-[3px] focus-visible:ring-cyan/40 focus-visible:border-cyan",
                      errors.message
                        ? "border-destructive"
                        : "border-[rgba(0,240,255,0.25)]"
                    )}
                  />
                  {errors.message && (
                    <p className="font-mono-rf text-[11px] text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-cyan py-3.5 font-mono-rf text-xs font-bold uppercase tracking-[0.22em] text-primary-foreground glow-cyan transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <Radio className="size-4" />
                  Transmit Signal
                  <Send className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

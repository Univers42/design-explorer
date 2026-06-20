import { useState, type FormEvent } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us who's tuning in."
    if (!values.email.trim()) e.email = "We need a frequency to reply on."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks scrambled."
    if (!values.message.trim()) e.message = "Drop us a line."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
      setValues({ name: "", email: "", message: "" })
    }
  }

  const field =
    "w-full rounded-lg border border-vapor-purple/40 bg-vapor-ink/50 px-4 py-3 font-mono text-sm text-white placeholder:text-muted-foreground outline-none transition-all focus:border-vapor-cyan focus:ring-2 focus:ring-vapor-cyan/40"

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="vapor-blob left-1/2 top-10 h-80 w-80 -translate-x-1/2 bg-vapor-purple/30" />
      <div className="mx-auto max-w-2xl px-4">
        <FadeUp className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-vapor-cyan neon-cyan">
            // Contact
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Let's get <span className="neon-pink">connected</span>
          </h2>
          <p className="mt-4 text-[#c8badf]">
            Tell us about your stack. We'll wire you into the grid within a day.
          </p>
        </FadeUp>

        <FadeUp className="mt-12">
          <div className="vapor-card vapor-gradient-border rounded-2xl p-6 sm:p-8">
            {sent ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <span className="grid size-16 place-items-center rounded-full bg-gradient-to-br from-vapor-mint/30 to-vapor-cyan/30 text-vapor-mint neon-ring">
                  <CheckCircle2 className="size-8" />
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  Transmission received
                </h3>
                <p className="max-w-sm text-[#c8badf]">
                  Thanks for reaching out. Our team will beam a reply back to
                  you shortly — keep an eye on your inbox at sunset.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-2 cursor-pointer rounded-full vapor-glass px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white hover:border-vapor-cyan hover:text-vapor-cyan"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-vapor-cyan"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    className={cn(field, errors.name && "border-destructive focus:ring-destructive/40")}
                    placeholder="Ada Lovelace"
                    value={values.name}
                    onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-xs text-destructive">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-vapor-cyan"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={cn(field, errors.email && "border-destructive focus:ring-destructive/40")}
                    placeholder="ada@synapse.dev"
                    value={values.email}
                    onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-xs text-destructive">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-vapor-cyan"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className={cn(field, "resize-none", errors.message && "border-destructive focus:ring-destructive/40")}
                    placeholder="We deploy 40x a day and want the grid..."
                    value={values.message}
                    onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <p className="mt-1.5 font-mono text-xs text-destructive">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-vapor-pink via-vapor-purple to-vapor-cyan px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-vapor-ink transition-transform hover:scale-[1.02] neon-ring"
                >
                  Transmit Message
                  <Send className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

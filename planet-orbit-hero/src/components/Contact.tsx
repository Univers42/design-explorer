import { useState } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us who's calling mission ops."
    if (!values.email.trim()) e.email = "We need a downlink address."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email doesn't look right."
    if (values.message.trim().length < 10)
      e.message = "A few more words about your mission, please."
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field =
    "w-full rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-foreground placeholder:text-muted-foreground/70 outline-none transition-all focus:border-accent/60 focus:ring-[3px] focus:ring-accent/25"

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="blob animate-blob right-[-8rem] top-0 h-[28rem] w-[28rem] bg-accent-2/20" />

      <div className="mx-auto max-w-2xl px-5">
        <div className="reveal glass rounded-3xl p-7 sm:p-10">
          {sent ? (
            <div className="flex flex-col items-center py-8 text-center">
              <div className="grid size-16 place-items-center rounded-full bg-accent/15 text-accent-3 ring-1 ring-inset ring-accent/30">
                <CheckCircle2 className="size-8" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-cinema">
                Telemetry received
              </h3>
              <p className="mt-2 max-w-sm text-muted-foreground">
                Thanks, {values.name.split(" ")[0] || "commander"}. A flight
                engineer will open a channel with you within one orbit.
              </p>
              <Button
                variant="glass"
                className="mt-7"
                onClick={() => {
                  setSent(false)
                  setValues({ name: "", email: "", message: "" })
                }}
              >
                Send another transmission
              </Button>
            </div>
          ) : (
            <>
              <div className="text-center">
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
                  Contact Mission Ops
                </span>
                <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-cinema sm:text-4xl">
                  Open a channel
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Tell us about your constellation and we'll plot a flight path.
                </p>
              </div>

              <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm text-foreground/80">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, name: e.target.value }))
                    }
                    className={cn(field, errors.name && "border-red-500/60 focus:ring-red-500/25")}
                    placeholder="Ada Lovelace"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-sm text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm text-foreground/80">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, email: e.target.value }))
                    }
                    className={cn(field, errors.email && "border-red-500/60 focus:ring-red-500/25")}
                    placeholder="commander@orbit.io"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-sm text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm text-foreground/80">
                    Mission brief
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, message: e.target.value }))
                    }
                    className={cn(field, "resize-none", errors.message && "border-red-500/60 focus:ring-red-500/25")}
                    placeholder="We're flying 12 Earth-observation satellites and need autonomous station-keeping…"
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-sm text-red-400">{errors.message}</p>
                  )}
                </div>

                <Button type="submit" size="lg" className="w-full group">
                  Transmit
                  <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

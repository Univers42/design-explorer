import { useState, type FormEvent } from "react"
import { Check, Loader2 } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle")

  const validate = () => {
    const next: Errors = {}
    if (!values.name.trim()) next.name = "Tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "A valid email, please."
    if (values.message.trim().length < 10)
      next.message = "A little more detail (10+ characters)."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus("loading")
    window.setTimeout(() => setStatus("done"), 900)
  }

  return (
    <section
      id="reach"
      className="relative overflow-hidden bg-[#0a0807] py-28 sm:py-36"
    >
      <div className="grain absolute inset-0" />
      <div
        aria-hidden
        className="animate-drift pointer-events-none absolute -left-32 top-10 h-[30rem] w-[30rem] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(184,116,58,0.35), rgba(0,0,0,0) 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 sm:px-8 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-accent">
              <span className="h-px w-10 bg-accent" />
              Reach Us
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-serif text-4xl tracking-display text-[#f6f4ef] sm:text-6xl">
              Begin the
              <span className="italic text-[#a89a86]"> journey.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#9a9082]">
              Tell us about the story you want to tell. We reply to every serious
              note within two working days.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-10 space-y-2 text-sm text-[#9a9082]">
              <p>
                <span className="text-[#f6f4ef]">Studio</span> — Lisbon ·
                Remote-first
              </p>
              <p>
                <span className="text-[#f6f4ef]">Email</span> —
                hello@aethera.studio
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur">
            {status === "done" ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-accent text-white">
                  <Check className="size-7" />
                </div>
                <h3 className="mt-6 font-serif text-3xl text-[#f6f4ef]">
                  Message received.
                </h3>
                <p className="mt-3 max-w-xs text-[#9a9082]">
                  Thank you, {values.name.split(" ")[0] || "friend"}. We'll be in
                  touch shortly to begin.
                </p>
                <button
                  onClick={() => {
                    setValues({ name: "", email: "", message: "" })
                    setStatus("idle")
                  }}
                  className="mt-8 cursor-pointer rounded-full border border-white/20 px-6 py-2.5 text-sm text-[#f6f4ef] transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#cabfae]">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={values.name}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, name: e.target.value }))
                    }
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                    className="border-white/15 bg-white/[0.06] text-[#f6f4ef] placeholder:text-[#7a715f]"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#cabfae]">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, email: e.target.value }))
                    }
                    placeholder="you@studio.com"
                    aria-invalid={!!errors.email}
                    className="border-white/15 bg-white/[0.06] text-[#f6f4ef] placeholder:text-[#7a715f]"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-[#cabfae]">
                    The story
                  </Label>
                  <textarea
                    id="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, message: e.target.value }))
                    }
                    placeholder="What are we building together?"
                    aria-invalid={!!errors.message}
                    className="w-full rounded-md border border-white/15 bg-white/[0.06] px-3 py-2 text-base text-[#f6f4ef] outline-none transition-[color,box-shadow] placeholder:text-[#7a715f] focus-visible:border-accent focus-visible:ring-[3px] focus-visible:ring-accent/40 md:text-sm"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-medium text-white transition-all duration-200 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0807]"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Begin Journey"
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

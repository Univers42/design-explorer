import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { Reveal } from "./Reveal"

export function Cta() {
  const [email, setEmail] = useState("")
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState("")

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr("Enter a valid work email")
      return
    }
    setErr("")
    setSent(true)
  }

  return (
    <section id="cta" className="mx-auto max-w-[1200px] px-5 pb-28 sm:px-8 sm:pb-40">
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] bg-ink px-6 py-20 text-paper sm:px-16 sm:py-28">
          {/* Oversized accent glow */}
          <div
            className="pointer-events-none absolute -bottom-32 -right-24 size-[28rem] rounded-full opacity-30 blur-[120px]"
            style={{ background: "var(--color-accent)" }}
          />
          {/* Giant ghost word */}
          <span
            className="pointer-events-none absolute -left-6 bottom-0 select-none font-medium leading-none text-paper/[0.04]"
            style={{ fontSize: "clamp(8rem,22vw,20rem)", letterSpacing: "-0.06em" }}
          >
            HR
          </span>

          <div className="relative max-w-[680px]">
            <p className="label-kicker text-accent">Ready when you are</p>
            <h2
              className="mt-6 text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.92]"
              style={{ letterSpacing: "-0.05em" }}
            >
              Start managing{" "}
              <span className="serif-italic text-accent" style={{ fontSize: "1.15em" }}>
                better
              </span>{" "}
              today.
            </h2>
            <p className="mt-6 max-w-[48ch] text-[1.1rem] leading-relaxed text-paper/65">
              Create your free account in minutes. No credit card, no setup
              calls — just calmer HR for your whole team.
            </p>

            <div className="mt-10 max-w-[540px]">
              {sent ? (
                <div className="flex items-center gap-3 rounded-pill border border-accent/40 bg-accent/15 px-6 py-4">
                  <span className="grid size-7 place-items-center rounded-full bg-accent text-accent-ink">
                    <Check className="size-4" />
                  </span>
                  <p className="text-[0.98rem] font-medium">
                    Welcome aboard — we sent setup steps to{" "}
                    <span className="font-mono">{email}</span>.
                  </p>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="flex flex-col gap-2 rounded-pill border border-paper/15 bg-paper/[0.06] p-2 backdrop-blur sm:flex-row sm:items-center">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (err) setErr("")
                      }}
                      placeholder="name@company.com"
                      aria-label="Work email"
                      aria-invalid={!!err}
                      className="min-w-0 flex-1 rounded-pill bg-transparent px-5 py-3 text-[1rem] text-paper outline-none placeholder:text-paper/40"
                    />
                    <button
                      type="submit"
                      className="btn-accent group inline-flex cursor-pointer items-center justify-center gap-2 rounded-pill px-6 py-3.5 text-[0.95rem] font-medium transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      Create free account
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                  {err && (
                    <p className="mt-2 pl-5 text-sm font-medium text-red-400">
                      {err}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

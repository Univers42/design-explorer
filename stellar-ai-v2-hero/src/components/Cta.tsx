import { useState } from "react"
import { ArrowRight, Check, AlertTriangle } from "lucide-react"
import { Reveal } from "./Reveal"

export function Cta() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError("Tell us your name.")
      return
    }
    if (!validEmail(email)) {
      setError("Enter a valid work email.")
      return
    }
    setError(null)
    setSent(true)
  }

  return (
    <section
      id="cta"
      className="relative scroll-mt-24 overflow-hidden border-t-[3px] border-bau-ink bg-bau-red px-4 py-20 text-bau-paper sm:px-6 sm:py-28"
    >
      <div className="bau-stripes pointer-events-none absolute left-0 top-0 h-full w-6" aria-hidden="true" />
      <div className="bau-stripes pointer-events-none absolute right-0 top-0 h-full w-6" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 size-72 rounded-full border-[3px] border-bau-paper/30" aria-hidden="true" />

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 border-[2px] border-bau-ink bg-bau-yellow px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-bau-ink">
            Start today
          </span>
          <h2 className="mx-auto mt-5 max-w-2xl text-[clamp(2.4rem,7vw,4.5rem)] leading-[0.92]">
            Sync your team.
            <br />
            <span className="bg-bau-ink px-3 text-bau-paper">Ship faster.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg font-body text-bau-paper/90">
            Free forever for solo builders. 14-day trial on every paid plan. No
            credit card, no lock-in.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-9 max-w-xl border-[3px] border-bau-ink bg-bau-paper p-6 text-left text-bau-ink shadow-[10px_10px_0px_0px_#141414]">
            {sent ? (
              <div className="anim-pop flex flex-col items-center gap-3 py-6 text-center">
                <span className="flex size-16 items-center justify-center border-[3px] border-bau-ink bg-bau-blue text-bau-paper">
                  <Check className="size-8" strokeWidth={3} />
                </span>
                <h3 className="text-2xl">You're in, {name.split(" ")[0]}!</h3>
                <p className="font-body text-sm text-bau-ink/75">
                  Check <span className="font-bold">{email}</span> for your magic
                  link. Welcome to Sync AI.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setName("")
                    setEmail("")
                  }}
                  className="bau-btn bau-btn-square mt-2 bg-bau-ink px-5 py-2.5 text-sm text-bau-paper"
                >
                  Sign up another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-widest"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ada Lovelace"
                    className="w-full border-[3px] border-bau-ink bg-bau-canvas px-4 py-3 font-body text-bau-ink outline-none placeholder:text-bau-ink/40 focus:bg-bau-yellow"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-widest"
                  >
                    Work email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ada@team.com"
                    className="w-full border-[3px] border-bau-ink bg-bau-canvas px-4 py-3 font-body text-bau-ink outline-none placeholder:text-bau-ink/40 focus:bg-bau-yellow"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="flex items-center gap-2 border-[2px] border-bau-ink bg-bau-red px-3 py-2 font-mono text-xs font-bold uppercase text-bau-paper"
                  >
                    <AlertTriangle className="size-4" /> {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="bau-btn bau-btn-square w-full bg-bau-ink py-4 text-base text-bau-paper"
                >
                  Get started free <ArrowRight className="size-5" />
                </button>
                <p className="text-center font-mono text-[10px] uppercase tracking-widest text-bau-ink/50">
                  No card required · Cancel anytime
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import { useState, type FormEvent } from "react"
import { CheckCircle2, Loader2, Mail } from "lucide-react"

export function Cta() {
  return (
    <main id="cta" className="scroll-mt-20 px-5 py-20 max-[900px]:py-[60px]">
      <div className="mx-auto grid w-full max-w-[1100px] grid-cols-[1.6fr_1fr] items-stretch gap-[30px] max-[900px]:grid-cols-1 max-[900px]:gap-[60px]">
        {/* Left — animated gradient CTA card (spec) */}
        <GradientCard />
        {/* Right — working signup form */}
        <SignupCard />
      </div>
    </main>
  )
}

function GradientCard() {
  const [hover, setHover] = useState(false)

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <div
      className="c5-animated-gradient flex flex-col items-center justify-center rounded-[24px] px-10 py-20 text-center text-white"
      style={{ boxShadow: "0 10px 30px rgba(0, 0, 0, 0.05)" }}
    >
      <h2
        className="mb-[15px] font-normal leading-[1.1]"
        style={{ fontSize: "3.5rem", letterSpacing: "-0.03em" }}
      >
        Ready to Transfer
        <br />
        Without Borders?
      </h2>
      <p className="mb-[30px] text-[0.9rem] font-normal opacity-85">
        Send Money Worldwide at the Best Rates
      </p>
      <button
        onClick={scrollTop}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="cursor-pointer border-none bg-neutral-900 text-[0.95rem] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        style={{
          padding: "14px 32px",
          borderRadius: "12px",
          boxShadow: hover
            ? "0 14px 30px rgba(0,0,0,0.4)"
            : "0 10px 20px rgba(0,0,0,0.3)",
        }}
      >
        Get Started Today
      </button>
    </div>
  )
}

function SignupCard() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle")

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const value = email.trim()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    if (!valid) {
      setError("Please enter a valid email address.")
      return
    }
    setError(null)
    setStatus("loading")
    // simulate request
    window.setTimeout(() => setStatus("done"), 900)
  }

  return (
    <div className="flex flex-col justify-center rounded-[24px] border border-border bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
      {status === "done" ? (
        <div className="flex flex-col items-center text-center">
          <CheckCircle2 className="size-12 text-green-600" />
          <h3 className="mt-4 text-xl font-bold tracking-tight">
            You&apos;re on the list
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            We sent a confirmation to{" "}
            <span className="font-medium text-neutral-900">{email}</span>. Check
            your inbox to claim your fee-free first transfer.
          </p>
          <button
            onClick={() => {
              setStatus("idle")
              setEmail("")
            }}
            className="mt-6 cursor-pointer rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40"
          >
            Send another
          </button>
        </div>
      ) : (
        <>
          <h3 className="text-xl font-bold tracking-tight">
            Create your free account
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Get your first transfer with zero fees. No credit card required.
          </p>

          <form onSubmit={submit} noValidate className="mt-6 space-y-3">
            <div>
              <label htmlFor="cta-email" className="sr-only">
                Email address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
                <input
                  id="cta-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError(null)
                  }}
                  placeholder="you@email.com"
                  aria-invalid={!!error}
                  aria-describedby={error ? "cta-email-error" : undefined}
                  className="h-12 w-full rounded-xl border border-input bg-white pl-10 pr-3 text-sm outline-none transition-colors placeholder:text-neutral-400 focus-visible:border-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-900/15 aria-[invalid=true]:border-destructive aria-[invalid=true]:ring-destructive/20"
                />
              </div>
              {error && (
                <p
                  id="cta-email-error"
                  className="mt-2 text-xs font-medium text-destructive"
                >
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-neutral-900 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Creating account…
                </>
              ) : (
                "Get started free"
              )}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-neutral-500">
            By continuing you agree to our Terms &amp; Privacy Policy.
          </p>
        </>
      )}
    </div>
  )
}

import { useState, type FormEvent } from "react"
import { CheckCircle2, Sparkles } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string }

export function Waitlist() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [role, setRole] = useState("Creator")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): boolean => {
    const next: Errors = {}
    if (name.trim().length < 2) next.name = "Tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Enter a valid email."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSent(true)
  }

  return (
    <section id="waitlist" className="relative overflow-hidden py-24">
      {/* sunset backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(80%_100%_at_50%_0%,rgba(255,113,206,0.22),transparent_60%),radial-gradient(80%_100%_at_50%_100%,rgba(1,205,254,0.18),transparent_60%)]" />
      <div className="vapor-grid opacity-50" />

      <div className="relative mx-auto max-w-[640px] px-6">
        <FadeUp>
          <div className="vapor-card scanlines p-8 md:p-10">
            <div className="mb-6 text-center">
              <span className="inline-flex items-center gap-2 rounded-[20px] border border-white/20 bg-white/10 px-4 py-1.5 text-[13px] font-medium text-white/80">
                <Sparkles className="h-3.5 w-3.5 text-[var(--color-vapor-mint)]" />
                Early access from May 1, 2026
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-chrome md:text-4xl">
                Join the Waitlist
              </h2>
              <p className="mt-3 text-sm text-white/60">
                Reserve your keys and build Web3 at the speed of experience.
              </p>
            </div>

            {sent ? (
              <div
                role="status"
                className="flex flex-col items-center gap-3 rounded-xl border border-[var(--color-vapor-mint)]/40 bg-[rgba(5,255,161,0.08)] px-6 py-10 text-center"
              >
                <CheckCircle2 className="h-12 w-12 text-[var(--color-vapor-mint)]" />
                <h3 className="font-display text-xl font-semibold text-white">
                  You're on the list, {name.split(" ")[0]}!
                </h3>
                <p className="text-sm text-white/65">
                  We'll beam your developer keys to{" "}
                  <span className="text-[var(--color-vapor-cyan)]">{email}</span>{" "}
                  the moment your slot unlocks.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                <Field
                  label="Name"
                  error={errors.name}
                >
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ada Lovelace"
                    className={inputCls(!!errors.name)}
                    aria-invalid={!!errors.name}
                  />
                </Field>

                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@future.xyz"
                    className={inputCls(!!errors.email)}
                    aria-invalid={!!errors.email}
                  />
                </Field>

                <Field label="I am a">
                  <div className="flex flex-wrap gap-2">
                    {["Creator", "Developer", "Studio"].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={cn(
                          "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-all",
                          role === r
                            ? "border-[var(--color-vapor-pink)] bg-[rgba(255,113,206,0.15)] text-white shadow-[0_0_14px_rgba(255,113,206,0.4)]"
                            : "border-white/15 text-white/60 hover:border-[var(--color-vapor-cyan)]/50 hover:text-white"
                        )}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </Field>

                <button
                  type="submit"
                  className="mt-2 cursor-pointer rounded-full bg-gradient-to-r from-[var(--color-vapor-pink)] via-[var(--color-vapor-purple)] to-[var(--color-vapor-cyan)] px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-widest text-[#0a0014] transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vapor-cyan)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#120026]"
                >
                  Reserve my slot
                </button>
              </form>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

function inputCls(invalid: boolean) {
  return cn(
    "h-12 w-full rounded-xl border bg-[rgba(10,0,20,0.6)] px-4 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-[var(--color-vapor-cyan)] focus:shadow-[0_0_16px_rgba(1,205,254,0.35)]",
    invalid
      ? "border-[var(--color-destructive)]"
      : "border-white/15"
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-mono text-base uppercase tracking-wider text-[var(--color-vapor-cyan)]">
        {label}
      </span>
      {children}
      {error && (
        <span className="text-xs text-[var(--color-destructive)]">{error}</span>
      )}
    </label>
  )
}

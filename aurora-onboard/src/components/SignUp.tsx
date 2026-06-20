import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Eye, EyeOff, Check, PartyPopper, Circle } from "lucide-react"
import { Sparkles } from "./Sparkles"
import { cn } from "@/lib/utils"

type Errors = Partial<Record<"first" | "last" | "email" | "password", string>>

export function SignUp() {
  const [form, setForm] = useState({ first: "", last: "", email: "", password: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [showPw, setShowPw] = useState(false)
  const [done, setDone] = useState(false)

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function validate(): Errors {
    const e: Errors = {}
    if (!form.first.trim()) e.first = "Required"
    if (!form.last.trim()) e.last = "Required"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email"
    if (form.password.length < 8) e.password = "Requires at least 8 symbols"
    return e
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setDone(true)
  }

  return (
    <section id="signup" className="relative overflow-hidden px-3 py-24 lg:px-4">
      <Sparkles />
      <div className="mx-auto grid max-w-6xl items-stretch gap-4 rounded-[2rem] bg-white/[0.03] p-2 ring-1 ring-white/10 lg:grid-cols-2 lg:p-3">
        {/* left: glossy promo panel */}
        <div className="scanlines relative hidden flex-col justify-end overflow-hidden rounded-[1.6rem] p-10 lg:flex">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(150deg,#ff4ecd 0%,#9d4bff 45%,#00f0ff 100%)",
              backgroundSize: "200% 200%",
              animation: "iris-pan 10s ease infinite",
            }}
          />
          <div className="float-slow absolute right-6 top-6 grid size-16 place-items-center rounded-full chrome-rail">
            <Circle className="size-7 fill-y2k-violet text-y2k-violet" />
          </div>
          <div className="relative z-10 space-y-4 text-white">
            <span className="inline-block rounded-full bg-black/25 px-3 py-1 font-mono text-xs uppercase tracking-widest backdrop-blur">
              phase 01 of 03
            </span>
            <h3 className="font-display text-4xl font-black leading-tight drop-shadow">
              Register your identity
            </h3>
            <p className="max-w-xs text-sm text-white/90 drop-shadow">
              Claim your handle, lock the front door, and we'll have your studio humming in
              minutes.
            </p>
          </div>
        </div>

        {/* right: form */}
        <div className="relative rounded-[1.6rem] bg-y2k-ink/60 px-5 py-10 backdrop-blur-xl sm:px-10">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex min-h-[28rem] flex-col items-center justify-center text-center"
              >
                <span className="mb-6 grid size-20 place-items-center rounded-full btn-cyan text-y2k-ink shadow-[0_0_40px_rgba(0,240,255,0.6)]">
                  <PartyPopper className="size-9" />
                </span>
                <h3 className="font-display text-3xl font-black text-iris">You're in!</h3>
                <p className="mt-3 max-w-sm text-y2k-lilac/85">
                  Welcome aboard,{" "}
                  <span className="font-semibold text-white">{form.first || "pilot"}</span>. Your
                  Aurora space is booting — check{" "}
                  <span className="text-y2k-cyan">{form.email}</span> to verify and jump to phase 02.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDone(false)
                    setForm({ first: "", last: "", email: "", password: "" })
                  }}
                  className="btn-y2k mt-8 cursor-pointer rounded-full px-7 py-3 font-display text-sm font-bold uppercase tracking-wider text-white transition-transform hover:scale-105 active:scale-95"
                >
                  Register another
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-7"
              >
                <div>
                  <h3 className="font-display text-3xl font-black tracking-tight">
                    <span className="text-chrome">Create</span>{" "}
                    <span className="text-iris">new profile</span>
                  </h3>
                  <p className="mt-2 text-sm text-y2k-lilac/60">
                    Input your basic details to begin the journey.
                  </p>
                </div>

                {/* social */}
                <div className="grid grid-cols-2 gap-3">
                  <SocialButton icon={GoogleIcon} label="Google" />
                  <SocialButton icon={GithubIcon} label="Github" />
                </div>

                <div className="relative flex items-center">
                  <span className="h-px flex-1 bg-white/10" />
                  <span className="px-4 text-xs font-medium uppercase tracking-widest text-y2k-lilac/50">
                    Or
                  </span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>

                <form onSubmit={onSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <Field
                      label="First name"
                      value={form.first}
                      onChange={(v) => set("first", v)}
                      error={errors.first}
                      placeholder="Ada"
                    />
                    <Field
                      label="Last name"
                      value={form.last}
                      onChange={(v) => set("last", v)}
                      error={errors.last}
                      placeholder="Lovelace"
                    />
                  </div>

                  <Field
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(v) => set("email", v)}
                    error={errors.email}
                    placeholder="you@studio.io"
                  />

                  <div>
                    <FieldLabel>Password</FieldLabel>
                    <div className="relative">
                      <input
                        type={showPw ? "text" : "password"}
                        value={form.password}
                        onChange={(e) => set("password", e.target.value)}
                        placeholder="••••••••"
                        className={inputCls(!!errors.password)}
                        aria-invalid={!!errors.password}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPw((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-y2k-lilac/60 transition-colors hover:text-y2k-cyan"
                        aria-label={showPw ? "Hide password" : "Show password"}
                      >
                        {showPw ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                      </button>
                    </div>
                    <p
                      className={cn(
                        "mt-1.5 text-xs",
                        errors.password ? "text-y2k-pink" : "text-y2k-lilac/45"
                      )}
                    >
                      {errors.password ?? "Requires at least 8 symbols."}
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="btn-y2k mt-2 flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-xl font-display text-sm font-bold uppercase tracking-wider text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Check className="size-5" />
                    Create account
                  </button>
                </form>

                <p className="text-center text-sm text-y2k-lilac/60">
                  Member of the team?{" "}
                  <a
                    href="#signup"
                    className="cursor-pointer font-semibold text-y2k-cyan hover:glow-cyan"
                  >
                    Log in
                  </a>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function inputCls(invalid: boolean) {
  return cn(
    "h-12 w-full rounded-xl border bg-white/[0.04] px-4 text-sm text-white outline-none transition-all placeholder:text-white/30",
    "focus:border-y2k-cyan focus:ring-2 focus:ring-y2k-cyan/40 focus:bg-white/[0.07]",
    invalid ? "border-y2k-pink ring-2 ring-y2k-pink/30" : "border-white/15"
  )
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-y2k-lilac/70">
      {children}
    </label>
  )
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={inputCls(!!error)}
        aria-invalid={!!error}
      />
      {error && <p className="mt-1.5 text-xs text-y2k-pink">{error}</p>}
    </div>
  )
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.4c-.24 1.4-1.7 4.1-5.4 4.1a6.2 6.2 0 0 1 0-12.4c1.77 0 2.96.76 3.64 1.41l2.48-2.39C16.46 3.1 14.43 2.2 12 2.2a9.8 9.8 0 1 0 0 19.6c5.66 0 9.4-3.98 9.4-9.58 0-.64-.07-1.13-.16-1.62H12Z"
      />
    </svg>
  )
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

function SocialButton({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
}) {
  return (
    <button
      type="button"
      className="group flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] font-medium text-white transition-all hover:border-y2k-cyan hover:bg-white/[0.08]"
    >
      <Icon className="size-5 text-y2k-lilac transition-colors group-hover:text-y2k-cyan" />
      <span className="text-sm">{label}</span>
    </button>
  )
}

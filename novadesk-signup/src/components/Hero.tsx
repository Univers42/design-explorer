import { useState } from "react"
import {
  Eye,
  EyeOff,
  Check,
  Globe,
  Apple,
  X,
  Sparkles,
  CheckCircle2,
  Layers,
  Cloud,
  Lock,
} from "lucide-react"
import { NovaLogo } from "./Logo"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { cn } from "@/lib/utils"

type Errors = { email?: string; password?: string; agreed?: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Hero() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [agreed, setAgreed] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  const validate = (): Errors => {
    const next: Errors = {}
    if (!email.trim()) next.email = "Enter your email."
    else if (!EMAIL_RE.test(email)) next.email = "That email doesn't look right."
    if (!password) next.password = "Choose a password."
    else if (password.length < 8) next.password = "Use at least 8 characters."
    if (!agreed) next.agreed = "Please accept the terms to continue."
    return next
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length === 0) setSubmitted(true)
  }

  return (
    <section
      id="signup"
      className="relative flex min-h-screen w-full items-center justify-center px-4 py-28 sm:py-32"
    >
      <div className="absolute left-1/2 top-24 -z-0 h-px w-[min(90%,72rem)] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-7 flex flex-col items-center text-center">
          <span className="glass-cell inline-flex items-center gap-2 rounded-pill px-4 py-1.5 text-xs font-medium text-foreground/85">
            <Sparkles size={13} className="text-[var(--accent-cyan)]" />
            Your workspace, in space
          </span>
          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            <span className="text-spatial">Step into NovaDesk.</span>
          </h1>
          <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            Set up your profile and jump in right now — a spatial desk where every
            app, doc and call floats exactly where you need it.
          </p>
        </div>

        {/* The floating two-column spatial window */}
        <div className="spatial-window animate-float overflow-hidden rounded-[2rem]">
          <div className="flex flex-col sm:min-h-[600px] sm:flex-row">
            {/* LEFT — sign-up form */}
            <div className="flex flex-1 flex-col px-6 py-8 sm:px-10 sm:py-10">
              <div className="flex items-center gap-2.5">
                <NovaLogo size={30} />
                <span className="text-lg font-semibold tracking-tight">
                  NovaDesk
                </span>
              </div>

              {submitted ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-4 py-10 text-center">
                  <div className="glass-cell flex size-16 items-center justify-center rounded-full">
                    <CheckCircle2 size={30} className="text-[var(--accent-cyan)]" />
                  </div>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    You're in orbit
                  </h2>
                  <p className="max-w-xs text-sm text-muted-foreground">
                    We sent a launch link to{" "}
                    <span className="font-medium text-foreground">{email}</span>.
                    Open it to enter your spatial desk.
                  </p>
                  <Button
                    variant="glass"
                    className="mt-2"
                    onClick={() => {
                      setSubmitted(false)
                      setEmail("")
                      setPassword("")
                      setAgreed(false)
                    }}
                  >
                    Use a different email
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  noValidate
                  className="mt-8 flex flex-col gap-5 sm:mt-auto"
                >
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight">
                      Sign up
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      Set up your profile and jump in right now.
                    </p>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="sr-only">
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Input Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p className="text-xs text-[var(--destructive)]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="password" className="sr-only">
                      Password
                    </label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Choose Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pr-11"
                        aria-invalid={!!errors.password}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 flex -translate-y-1/2 cursor-pointer items-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:text-foreground"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-xs text-[var(--destructive)]">
                        {errors.password}
                      </p>
                    )}
                  </div>

                  {/* Terms checkbox */}
                  <div className="flex flex-col gap-1.5">
                    <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                      />
                      <span
                        className={cn(
                          "gaze mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-[5px] border transition-all",
                          agreed
                            ? "border-[var(--accent-blue)] bg-[var(--accent-blue)] shadow-[0_0_14px_rgba(76,141,255,0.45)]"
                            : "border-white/30 bg-white/5"
                        )}
                      >
                        {agreed && <Check size={12} className="text-white" strokeWidth={3} />}
                      </span>
                      <span>
                        I Agree On The{" "}
                        <a
                          href="#"
                          onClick={(e) => e.preventDefault()}
                          className="text-foreground/90 underline underline-offset-2 hover:text-foreground"
                        >
                          Rules
                        </a>{" "}
                        &{" "}
                        <a
                          href="#"
                          onClick={(e) => e.preventDefault()}
                          className="text-foreground/90 underline underline-offset-2 hover:text-foreground"
                        >
                          Privacy Notice
                        </a>
                      </span>
                    </label>
                    {errors.agreed && (
                      <p className="text-xs text-[var(--destructive)]">
                        {errors.agreed}
                      </p>
                    )}
                  </div>

                  <Button type="submit" variant="accent" className="w-full">
                    Launch Account
                  </Button>

                  {/* Divider */}
                  <div className="flex items-center gap-3">
                    <span className="h-px flex-1 bg-white/12" />
                    <span className="text-xs text-muted-foreground">
                      or join us via
                    </span>
                    <span className="h-px flex-1 bg-white/12" />
                  </div>

                  {/* Social */}
                  <div className="flex gap-2.5">
                    {[
                      { Icon: Globe, label: "Google" },
                      { Icon: Apple, label: "Apple" },
                      { Icon: X, label: "Twitter" },
                    ].map(({ Icon, label }) => (
                      <button
                        key={label}
                        type="button"
                        aria-label={`Continue with ${label}`}
                        className="gaze glass-cell flex flex-1 cursor-pointer items-center justify-center rounded-xl py-2.5 text-foreground/80 transition-colors hover:bg-white/14 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                      >
                        <Icon size={16} />
                      </button>
                    ))}
                  </div>

                  <p className="text-center text-xs text-muted-foreground">
                    Already Hold An Account?{" "}
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="font-medium text-foreground/90 hover:text-foreground"
                    >
                      Enter
                    </a>
                  </p>
                </form>
              )}
            </div>

            {/* RIGHT — floating glass preview (desktop) */}
            <div className="relative hidden flex-1 items-center justify-center overflow-hidden border-l border-white/10 bg-white/[0.04] sm:flex">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_70%_20%,rgba(76,141,255,0.22),transparent_60%)]" />
              <div className="relative z-10 w-full max-w-xs px-8">
                <div className="mb-8 flex justify-center">
                  <NovaLogo size={40} className="drop-shadow-[0_8px_24px_rgba(120,170,255,0.5)]" />
                </div>
                {/* Stacked floating glass cells — depth showcase */}
                <div className="flex flex-col gap-3.5">
                  {[
                    { Icon: Layers, title: "Floating spaces", sub: "Pin any window in 3D" },
                    { Icon: Cloud, title: "Synced everywhere", sub: "Pick up on any device" },
                    { Icon: Lock, title: "Private by default", sub: "End-to-end encrypted" },
                  ].map(({ Icon, title, sub }, i) => (
                    <div
                      key={title}
                      className="gaze glass-cell flex items-center gap-3 rounded-2xl px-4 py-3.5"
                      style={{ transform: `translateX(${i === 1 ? 14 : 0}px)` }}
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[var(--accent-cyan)]">
                        <Icon size={17} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium">{title}</span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {sub}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          No credit card needed. Free spatial desk for your first 30 days.
        </p>
      </div>
    </section>
  )
}

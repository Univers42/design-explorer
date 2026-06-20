import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { Check, Loader2, Mail, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const EASE = [0.16, 1, 0.3, 1] as const

const rhythms = ["Morning", "Midday", "Evening"] as const

export function Access() {
  const [email, setEmail] = useState("")
  const [rhythm, setRhythm] = useState<(typeof rhythms)[number]>("Morning")
  const [error, setError] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle")

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!ok) {
      setError("Please enter a valid email so we can send your dot.")
      return
    }
    setError("")
    setStatus("loading")
    setTimeout(() => setStatus("done"), 900)
  }

  return (
    <section id="access" className="relative overflow-hidden bg-[#1a1a1a] py-20 text-white md:py-28">
      <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-[0.16]" />
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-[#0871E7]/30 blur-[120px]"
      />
      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-sans text-[12px] font-semibold tracking-wide text-white/80 uppercase">
          Request access
        </span>
        <h2 className="font-instrument mt-5 text-[42px] leading-[0.92] tracking-tight md:text-[60px]">
          Claim your dot.
        </h2>
        <p className="mx-auto mt-4 max-w-md font-sans text-[16px] text-white/60 md:text-[18px]">
          Join 240k+ quiet minds. One message a day. Free, forever — no card, no
          noise.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto mt-10 max-w-md"
        >
          {status === "done" ? (
            <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-8">
              <div className="mx-auto grid size-14 place-items-center rounded-full bg-[#0871E7] text-white shadow-[inset_0_-4px_4px_rgba(255,255,255,0.39)]">
                <Check className="size-7" />
              </div>
              <h3 className="font-instrument mt-5 text-[28px] tracking-tight">
                You're on the list
              </h3>
              <p className="mt-2 font-sans text-[15px] text-white/65">
                Your first dot. lands {rhythm.toLowerCase()}. Watch your inbox at{" "}
                <span className="text-white">{email}</span>.
              </p>
              <Button
                variant="outline"
                className="mt-6 border-white/20 bg-white/5 text-white hover:bg-white/10"
                onClick={() => {
                  setStatus("idle")
                  setEmail("")
                }}
              >
                Add another
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="text-left">
              <label
                htmlFor="email"
                className="mb-2 block font-sans text-[13px] font-medium text-white/70"
              >
                Email address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/40" />
                <input
                  id="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@quiet.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError("")
                  }}
                  aria-invalid={!!error}
                  aria-describedby={error ? "email-error" : undefined}
                  className={cn(
                    "w-full rounded-full border-2 bg-white/[0.06] py-3.5 pr-4 pl-11 font-sans text-[15px] text-white placeholder:text-white/35 outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-[#0871E7]/40",
                    error ? "border-[#ef4444]" : "border-white/15 focus:border-[#0871E7]"
                  )}
                />
              </div>
              {error && (
                <p id="email-error" className="mt-2 font-sans text-[13px] text-[#fca5a5]">
                  {error}
                </p>
              )}

              <span className="mt-5 mb-2 block font-sans text-[13px] font-medium text-white/70">
                When should your dot. arrive?
              </span>
              <div className="grid grid-cols-3 gap-2">
                {rhythms.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRhythm(r)}
                    className={cn(
                      "cursor-pointer rounded-full border-2 py-2.5 font-sans text-[14px] transition-all focus-visible:ring-[3px] focus-visible:ring-[#0871E7]/40 focus-visible:outline-none",
                      rhythm === r
                        ? "border-[#0871E7] bg-[#0871E7] text-white shadow-[inset_0_-3px_4px_rgba(255,255,255,0.3)]"
                        : "border-white/15 bg-white/[0.04] text-white/70 hover:border-white/30"
                    )}
                    aria-pressed={rhythm === r}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={status === "loading"}
                className="mt-6 w-full"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Reserving your dot.
                  </>
                ) : (
                  <>
                    Request my dot.
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
              <p className="mt-3 text-center font-sans text-[12px] text-white/40">
                No spam. No tracking. Just one quiet note a day.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}

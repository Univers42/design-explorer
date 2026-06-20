import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, Check, Loader2, PartyPopper } from "lucide-react"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Status = "idle" | "loading" | "done"

export function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>("idle")

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (status === "loading") return
    if (!EMAIL_RE.test(email.trim())) {
      setError("Hmm, that email looks broken. Try again ✦")
      return
    }
    setError(null)
    setStatus("loading")
    // simulate a request
    window.setTimeout(() => setStatus("done"), 900)
  }

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="chrome-panel flex items-center gap-3 rounded-full px-5 py-4 text-left"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-b from-white via-[#9ffcff] to-[#00b3ff] shadow-[inset_0_2px_2px_rgba(255,255,255,0.9)]">
              <PartyPopper className="h-5 w-5 text-[#003a4a]" strokeWidth={2.5} />
            </span>
            <div>
              <p className="font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>
                You're on the list! ✦
              </p>
              <p className="text-sm text-white/75">
                We saved a glossy slot for <span className="text-[#00ffff]">{email}</span>. Watch your inbox.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={submit}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="chrome-panel flex flex-col gap-2 rounded-full p-2 sm:flex-row sm:items-center"
          >
            <input
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@futuremail.com"
              value={email}
              aria-label="Email address"
              aria-invalid={!!error}
              onChange={(e) => {
                setEmail(e.target.value)
                if (error) setError(null)
              }}
              className="min-w-0 flex-1 rounded-full bg-transparent px-5 py-3 text-base text-white placeholder:text-white/45 focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="y2k-btn h-12 px-7 text-sm disabled:opacity-70"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Beaming…
                </>
              ) : compact ? (
                <>
                  Notify me <ArrowRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  Get early access <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 pl-5 text-left text-sm font-medium text-[#ff69b4] neon-pink-glow"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      {status === "idle" && !compact && (
        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-white/55">
          <Check className="h-3.5 w-3.5 text-[#00ffff]" /> Unsubscribe anytime. No spam, just sparkle.
        </p>
      )}
    </div>
  )
}

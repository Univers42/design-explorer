import { useState } from "react"
import { ArrowRight, Check, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

type Status = "idle" | "loading" | "done"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * The single high-contrast CTA at the heart of this hero-centric page.
 * `tone="dark"` styles it for the dark hero stage; `tone="light"` for the
 * light closing CTA section. Real client-side validation + success state.
 */
export function JoinForm({
  tone = "dark",
  id,
}: {
  tone?: "dark" | "light"
  id?: string
}) {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState("")

  const dark = tone === "dark"

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === "loading") return
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email address.")
      return
    }
    setError("")
    setStatus("loading")
    window.setTimeout(() => setStatus("done"), 850)
  }

  if (status === "done") {
    return (
      <div
        id={id}
        className={cn(
          "flex items-center gap-3 rounded-2xl px-5 py-4 text-left",
          dark
            ? "glass-dark text-white"
            : "border border-primary/25 bg-accent text-secondary-foreground"
        )}
        role="status"
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-5" />
        </span>
        <div>
          <p className="font-semibold">You're in orbit.</p>
          <p className={cn("text-sm", dark ? "text-white/70" : "text-muted-foreground")}>
            Check your inbox for your welcome issue.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form id={id} onSubmit={onSubmit} noValidate className="w-full">
      <div
        className={cn(
          "flex flex-col gap-2 rounded-2xl p-2 sm:flex-row sm:items-center",
          dark ? "glass-dark" : "border border-border bg-white shadow-sm"
        )}
      >
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Enter your email here"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (error) setError("")
          }}
          aria-invalid={!!error}
          className={cn(
            "h-12 w-full flex-1 rounded-xl bg-transparent px-4 text-base outline-none placeholder:opacity-70 focus-visible:ring-2 focus-visible:ring-ring",
            dark ? "text-white placeholder:text-white/55" : "text-foreground placeholder:text-muted-foreground"
          )}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="group inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 text-base font-semibold text-primary-foreground transition-transform hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:opacity-70 cta-glow cta-pulse"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="size-5 animate-spin" /> Joining
            </>
          ) : (
            <>
              Join now
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
      {error && (
        <p
          className={cn(
            "mt-2 pl-1 text-sm font-medium",
            dark ? "text-cyan" : "text-destructive"
          )}
        >
          {error}
        </p>
      )}
    </form>
  )
}

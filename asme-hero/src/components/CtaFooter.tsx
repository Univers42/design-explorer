import { useState } from "react"
import { Globe, ArrowRight, Check } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"

const cols = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Collections", "Changelog"],
  },
  { title: "Company", links: ["About", "Manifesto", "Careers", "Press"] },
  { title: "Resources", links: ["Blog", "Help center", "API", "Status"] },
]

export function CtaFooter() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle")

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    setStatus(ok ? "success" : "error")
  }

  return (
    <footer className="relative overflow-hidden">
      {/* Aurora CTA band */}
      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-10">
        <FadeUp>
          <div className="liquid-glass iridescent relative overflow-hidden rounded-[2rem] px-8 py-14 text-center md:px-16 md:py-20">
            <div className="aurora-mesh opacity-50" aria-hidden="true" />
            <div className="relative">
              <h2 className="font-display mx-auto max-w-2xl text-4xl leading-tight md:text-5xl">
                Join the <span className="text-aurora italic">curious</span>{" "}
                today
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm text-white/80">
                One luminous email a day. Unsubscribe whenever you like — no hard
                feelings.
              </p>
              <form
                onSubmit={onSubmit}
                noValidate
                className="mx-auto mt-8 max-w-md"
              >
                <div className="liquid-glass flex items-center gap-3 rounded-full py-2 pl-6 pr-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (status !== "idle") setStatus("idle")
                    }}
                    placeholder="Enter your email"
                    aria-label="Email address"
                    aria-invalid={status === "error"}
                    className="w-full bg-transparent text-base text-white outline-none placeholder:text-white/40"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-white p-3 text-black transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora-cyan"
                  >
                    {status === "success" ? (
                      <Check size={20} />
                    ) : (
                      <ArrowRight size={20} />
                    )}
                  </button>
                </div>
                <p aria-live="polite" className="mt-3 text-sm">
                  {status === "success" ? (
                    <span className="text-aurora-green">
                      Subscribed — see you in your inbox.
                    </span>
                  ) : status === "error" ? (
                    <span className="text-aurora-magenta">
                      Please enter a valid email address.
                    </span>
                  ) : (
                    <span className="text-white/50">
                      We&apos;ll never share your email.
                    </span>
                  )}
                </p>
              </form>
            </div>
          </div>
        </FadeUp>
      </div>

      {/* Footer grid */}
      <div className="mx-auto max-w-6xl px-6 pb-12">
        <div className="grid gap-10 border-t border-white/10 pt-12 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <a
              href="#top"
              className="flex cursor-pointer items-center gap-2 text-white"
            >
              <Globe size={22} className="text-aurora-cyan" />
              <span className="text-lg font-semibold">Asme</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              The aurora-bright home for curious minds. Discover more, calmly.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold text-white">{c.title}</h4>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-white"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Asme. All rights reserved.</span>
          <span>Made for the curious, lit by the aurora.</span>
        </div>
      </div>
    </footer>
  )
}

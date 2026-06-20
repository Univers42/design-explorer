import { useState } from "react"
import { ArrowUp, Copy, Check } from "lucide-react"
import { Logo } from "./Logo"
import { TapButton } from "./TapButton"

const COLS: { title: string; links: string[] }[] = [
  { title: "Product", links: ["Features", "How it works", "Pricing", "Changelog"] },
  { title: "Company", links: ["About", "Customers", "Careers", "Blog"] },
  { title: "Resources", links: ["Docs", "API", "Security", "Status"] },
]

export function Footer() {
  const [copied, setCopied] = useState(false)
  const email = "hello@ecovolta.ai"

  const copy = () => {
    navigator.clipboard?.writeText(email).then(
      () => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1600)
      },
      () => {}
    )
  }

  const scrollTo = (label: string) => {
    const map: Record<string, string> = {
      Features: "#product",
      "How it works": "#how",
      Pricing: "#pricing",
      Customers: "#customers",
      Docs: "#faq",
      API: "#faq",
    }
    const target = map[label]
    if (target) document.querySelector(target)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="border-t border-line bg-white/60 backdrop-blur-sm">
      <div className="mx-auto max-w-[1110px] px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-1.5">
              <Logo />
              <span className="text-[26px] leading-none text-ink" style={{ fontFamily: "var(--font-serif)" }}>
                closer
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-ink-soft/75" style={{ fontFamily: "var(--font-sans)" }}>
              The AI sales agent that does your outbound while you close deals. Built by EcoVolta.
            </p>
            <button
              onClick={copy}
              className="group mt-4 inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink-soft transition-all duration-150 hover:border-line-strong active:scale-[0.98]"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {email}
              <span className="relative flex h-4 w-4 items-center justify-center">
                <Copy
                  className={`absolute size-4 transition-all duration-150 ${copied ? "scale-0 opacity-0" : "scale-100 opacity-100"}`}
                />
                <Check
                  className={`absolute size-4 text-[var(--color-success)] transition-all duration-150 ${copied ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                />
              </span>
            </button>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4
                className="text-sm text-ink"
                style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}
              >
                {col.title}
              </h4>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <button
                      onClick={() => scrollTo(l)}
                      className="group relative text-sm text-ink-soft/75 transition-colors duration-100 hover:text-ink"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {l}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-150 group-hover:w-full" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="text-xs text-muted" style={{ fontFamily: "var(--font-sans)" }}>
            © {new Date().getFullYear()} EcoVolta. All rights reserved.
          </p>
          <TapButton
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="btn-light group flex h-10 items-center gap-2 rounded-xl px-4 text-sm"
            style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}
          >
            Back to top
            <ArrowUp className="size-4 transition-transform duration-150 group-hover:-translate-y-0.5" />
          </TapButton>
        </div>
      </div>
    </footer>
  )
}

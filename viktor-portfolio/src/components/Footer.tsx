import { Button } from "@/components/ui/button"
import { ArrowRight, GitBranch, Link2, Send } from "lucide-react"

const COLS = [
  { title: "Work", links: ["Why VK-01", "Process", "Results", "Pricing"], hrefs: ["#features", "#process", "#proof", "#pricing"] },
  { title: "Company", links: ["About", "FAQ", "Privacy", "Terms"], hrefs: ["#top", "#faq", "#faq", "#faq"] },
]

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Final CTA band */}
        <div className="grid gap-6 border-b border-white/10 py-12 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <h2 className="display text-2xl font-extrabold sm:text-3xl">
              Ready to stop the leak?
            </h2>
            <p className="mt-2 text-sm text-white/70">
              2 sprint slots left this cohort. The audit is free — start there.
            </p>
          </div>
          <Button variant="cta" size="lg" onClick={() => go("#book")}>
            Book your free audit <ArrowRight className="size-4" />
          </Button>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-md bg-primary font-display text-sm font-extrabold text-primary-foreground">
                V
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight">
                VIKTOR<span className="text-accent">-O</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-white/60">
              Modern architect shipping conversion-tuned products on the VK-01
              React engine. Fixed scope. Real lift.
            </p>
            <div className="mt-4 flex gap-2">
              {[GitBranch, Link2, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault()
                    go("#top")
                  }}
                  className="grid size-9 cursor-pointer place-items-center rounded-lg border border-white/15 text-white/70 transition hover:border-accent hover:text-accent outline-none focus-visible:ring-[3px] focus-visible:ring-accent/50"
                  aria-label="Social link"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-[0.7rem] uppercase tracking-widest text-white/50">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l, i) => (
                  <li key={l}>
                    <button
                      onClick={() => go(col.hrefs[i])}
                      className="cursor-pointer text-sm text-white/70 transition hover:text-white outline-none focus-visible:ring-[3px] focus-visible:ring-accent/50 rounded"
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
          <p>© 2026 Viktor-O. All rights reserved.</p>
          <p className="font-mono uppercase tracking-widest">
            Built on the VK-01 React Engine
          </p>
        </div>
      </div>
    </footer>
  )
}

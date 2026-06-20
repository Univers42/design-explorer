import { Workflow, MessageCircle, Share2, Globe } from "lucide-react"

const COLS = [
  { title: "Product", links: ["Features", "Integrations", "Pricing", "Changelog", "Status"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Press", "Contact"] },
  { title: "Resources", links: ["Docs", "Templates", "Community", "Security", "API"] },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-card/40">
      {/* moving gradient seam */}
      <div className="h-px w-full grad-fill" style={{ animationDuration: "6s" }} aria-hidden />

      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl grad-fill text-[#07060d]">
                <Workflow className="size-5" />
              </span>
              <span className="font-display text-lg font-bold">
                Flow<span className="text-gradient-static">motion</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              The motion engine for your operations. Connect, describe, and let
              autonomous agents move the work forward.
            </p>
            <div className="mt-5 flex gap-2">
              {[MessageCircle, Share2, Globe].map((Icon, i) => (
                <a
                  key={i}
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/10 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-cyan/50 hover:text-cyan"
                  aria-label="social link"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-semibold">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      onClick={(e) => {
                        e.preventDefault()
                        window.scrollTo({ top: 0, behavior: "smooth" })
                      }}
                      className="group inline-flex cursor-pointer items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span className="h-px w-0 bg-cyan transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Flowmotion Labs. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span className="size-1.5 animate-pulse rounded-full bg-lime" />
            All systems operational
          </p>
        </div>
      </div>
    </footer>
  )
}

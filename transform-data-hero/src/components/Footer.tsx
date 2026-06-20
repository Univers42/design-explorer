import { Boxes, GitBranch, Bird, Briefcase } from "lucide-react"
import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (href: string) => {
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="bg-ink px-4 py-14 text-white sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="font-display flex items-center gap-2 text-2xl font-bold tracking-tight">
              <span className="grid h-10 w-10 place-items-center rounded-lg border-[3px] border-white bg-[var(--color-neon)] text-ink">
                <Boxes className="h-5 w-5" strokeWidth={2.5} />
              </span>
              Datablock
            </div>
            <p className="mt-4 text-base font-medium leading-relaxed text-white/65">
              Upload your information and get powerful insights right away. Built block
              by block for teams that move fast.
            </p>
            <div className="mt-6 flex gap-3">
              {[Bird, GitBranch, Briefcase].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault()
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                  aria-label="social link"
                  className="grid h-11 w-11 place-items-center rounded-lg border-[3px] border-white bg-transparent transition-colors hover:bg-[var(--color-neon)] hover:text-ink"
                >
                  <Icon className="h-5 w-5" strokeWidth={2.5} />
                </a>
              ))}
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
            <div className="flex flex-col gap-3">
              <span className="font-display text-sm font-bold uppercase tracking-wide text-[var(--color-neon)]">
                Product
              </span>
              {NAV_LINKS.map((l) => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  className="text-left text-base font-medium text-white/70 transition-colors hover:text-white"
                >
                  {l.label}
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-display text-sm font-bold uppercase tracking-wide text-[var(--color-cyan)]">
                Company
              </span>
              {["About", "Careers", "Blog", "Press"].map((l) => (
                <button
                  key={l}
                  onClick={() => go("#community")}
                  className="text-left text-base font-medium text-white/70 transition-colors hover:text-white"
                >
                  {l}
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-display text-sm font-bold uppercase tracking-wide text-[var(--color-sun)]">
                Legal
              </span>
              {["Privacy", "Terms", "Security", "DPA"].map((l) => (
                <button
                  key={l}
                  onClick={() => go("#faq")}
                  className="text-left text-base font-medium text-white/70 transition-colors hover:text-white"
                >
                  {l}
                </button>
              ))}
            </div>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t-[3px] border-white/20 pt-6 text-sm font-medium text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} Datablock, Inc. Transform data quickly.</span>
          <span className="font-display tracking-tight">Made with neon and hard edges.</span>
        </div>
      </div>
    </footer>
  )
}

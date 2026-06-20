import { Star, ArrowUp } from "lucide-react"
import { NAV_LINKS } from "@/data"

export function Footer() {
  const year = new Date().getFullYear()
  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="bg-ink text-paper">
      <div className="stripes h-4 w-full" />
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                go("#top")
              }}
              className="group flex w-fit cursor-pointer items-center gap-2"
            >
              <span className="flex size-10 items-center justify-center border-2 border-paper bg-paper text-ink group-hover:bg-red group-hover:text-paper">
                <Star className="size-5" fill="currentColor" />
              </span>
              <span className="font-mono text-2xl font-bold tracking-tight">
                COSMIC<span className="text-red">*</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm font-mono text-sm leading-relaxed text-paper/70">
              Raw, brutalist design and engineering for brands that would rather
              be remembered than be tasteful.
            </p>
          </div>

          <div>
            <h4 className="label-mono mb-4 text-paper/60">Navigate</h4>
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault()
                      go(l.href)
                    }}
                    className="cursor-pointer font-mono text-sm uppercase tracking-wide hover:bg-yellow hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="label-mono mb-4 text-paper/60">Elsewhere</h4>
            <ul className="flex flex-col gap-2">
              {["Instagram", "Are.na", "GitHub", "Read.cv"].map((s) => (
                <li key={s}>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      go("#contact")
                    }}
                    className="cursor-pointer font-mono text-sm uppercase tracking-wide hover:bg-yellow hover:text-ink"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t-[3px] border-paper pt-6 md:flex-row md:items-center">
          <span className="label-mono text-paper/60">
            © {year} Jett Aurelius — COSMIC Studio. Built raw.
          </span>
          <button
            type="button"
            onClick={() => go("#top")}
            className="flex cursor-pointer items-center gap-2 border-2 border-paper bg-yellow px-3 py-2 font-mono text-xs font-bold uppercase tracking-wide text-ink shadow-brutal-white press hover:bg-red hover:text-paper"
          >
            Back to top <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}

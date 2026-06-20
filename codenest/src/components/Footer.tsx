import { Code2, Globe, MessageCircle, Video } from "lucide-react"
import { NAV_LINKS } from "@/data"

const COLS = [
  { title: "Learn", links: ["Tracks", "Projects", "Challenges", "Roadmaps"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
  { title: "Support", links: ["Help center", "Community", "Status", "Contact"] },
]

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t-[4px] border-ink bg-ink px-3 pt-16 pb-8 text-paper sm:px-5">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center border-[3px] border-paper bg-lime text-ink">
                <Code2 className="size-5" strokeWidth={2.6} />
              </span>
              <span className="font-display text-xl font-black tracking-tight">
                CodeNest
              </span>
            </div>
            <p className="mt-4 max-w-xs font-grotesk text-sm text-paper/70">
              The browser-first coding school. Learn by shipping, taught by
              industry professionals.
            </p>
            <div className="mt-5 flex gap-3">
              {[Globe, MessageCircle, Video].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault()
                    go("#top")
                  }}
                  aria-label="Social link"
                  className="grid size-10 cursor-pointer place-items-center border-[3px] border-paper bg-ink transition-colors hover:bg-pink hover:text-ink"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.title}>
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-lime">
                {c.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      onClick={(e) => {
                        e.preventDefault()
                        go("#top")
                      }}
                      className="cursor-pointer font-grotesk text-sm text-paper/75 transition-colors hover:text-yellow"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t-[3px] border-paper/30 pt-6 sm:flex-row">
          <p className="font-mono text-xs text-paper/60">
            © {new Date().getFullYear()} CodeNest Labs. Built for builders.
          </p>
          <div className="flex gap-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="cursor-pointer border-2 border-paper/40 px-2 py-1 font-mono text-[0.65rem] font-bold uppercase tracking-widest text-paper/70 transition-colors hover:border-yellow hover:text-yellow"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

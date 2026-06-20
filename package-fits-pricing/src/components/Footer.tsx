import { Sparkles } from "lucide-react"

const cols = [
  {
    title: "Plans",
    links: ["Product Design", "Growth Partner", "Compare plans", "Guarantee"],
  },
  {
    title: "Company",
    links: ["Our work", "Process", "Careers", "Contact"],
  },
  {
    title: "Resources",
    links: ["Conversion guide", "Case studies", "Teardowns", "FAQ"],
  },
]

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t border-foreground/10 bg-card/60">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
              className="flex items-center gap-2 font-display text-xl font-semibold text-foreground"
            >
              <span className="grid size-8 place-items-center rounded-lg bg-primary text-[var(--accent)]">
                <Sparkles className="size-4" />
              </span>
              Tilt
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Conversion-focused product design. Two plans, one job: turn more visitors
              into customers.
            </p>
            <button
              onClick={() => go("#cta")}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-foreground)] transition-transform hover:-translate-y-0.5"
            >
              Get a free recommendation
            </button>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="eyebrow text-muted-foreground">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <button
                      onClick={() => go("#cta")}
                      className="cursor-pointer text-sm text-foreground/75 transition-colors hover:text-foreground"
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-foreground/10 pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Tilt Studio. Designed to convert.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => go("#cta")} className="cursor-pointer hover:text-foreground">
              Privacy
            </button>
            <button onClick={() => go("#cta")} className="cursor-pointer hover:text-foreground">
              Terms
            </button>
            <span className="flex items-center gap-1.5">
              <span className="live-dot size-2 rounded-full bg-[var(--success)]" />
              All systems go
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

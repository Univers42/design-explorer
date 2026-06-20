const COLS = [
  { title: "Product", links: ["Onboarding", "Payroll", "Time off", "Analytics"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
  { title: "Resources", links: ["Docs", "Guides", "Status", "Changelog"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security", "DPA"] },
]

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.5fr_2fr]">
          <div>
            <button
              onClick={() => go("#top")}
              className="flex cursor-pointer items-center gap-2.5"
            >
              <span className="grid size-8 place-items-center rounded-xl bg-ink text-paper">
                <span className="font-mono text-sm font-bold">P</span>
              </span>
              <span className="text-[1.05rem] font-semibold tracking-tight">
                Peoplekit
              </span>
            </button>
            <p className="mt-5 max-w-[34ch] text-[0.98rem] leading-relaxed text-ink-soft/65">
              Simple management for your remote team. Onboarding, payroll, and
              people — all in one calm place.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLS.map((c) => (
              <div key={c.title}>
                <h4 className="label-kicker text-ink-soft/45">{c.title}</h4>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l}>
                      <button
                        onClick={() => go("#top")}
                        className="underline-grow cursor-pointer text-[0.95rem] text-ink-soft/80 transition-colors hover:text-ink"
                      >
                        {l}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Oversized wordmark */}
        <div
          className="mt-20 select-none overflow-hidden text-[clamp(3.5rem,17vw,15rem)] font-medium leading-[0.8] text-ink"
          style={{ letterSpacing: "-0.06em" }}
        >
          Peoplekit<span className="text-accent">.</span>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-8 text-sm text-ink-soft/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Peoplekit, Inc. All rights reserved.</p>
          <p className="font-mono">Made for remote teams · everywhere</p>
        </div>
      </div>
    </footer>
  )
}

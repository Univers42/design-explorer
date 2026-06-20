const COLS = [
  {
    title: "Product",
    links: ["Features", "Workflow", "Pricing", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Docs", "Templates", "Community", "Status"],
  },
]

function Brand() {
  return (
    <div className="flex select-none items-center">
      <span className="text-[20px] font-extrabold tracking-tight text-[var(--color-ink)]">
        Script
      </span>
      <span className="ml-1.5 flex translate-y-[1px] rotate-[-15deg] flex-col gap-[2.5px]">
        <span className="h-[1.5px] w-3.5 rounded-full bg-[var(--color-ink)]" />
        <span className="h-[1.5px] w-2.5 translate-x-[2px] rounded-full bg-[color:var(--color-primary)]" />
        <span className="h-[1.5px] w-3 translate-x-[4px] rounded-full bg-[var(--color-ink-soft)]" />
      </span>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="px-4 pb-8 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="bento grid grid-cols-2 gap-8 p-8 sm:p-10 md:grid-cols-5">
          <div className="col-span-2">
            <Brand />
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-[var(--color-ink-soft)]">
              The minimal workflow SaaS that turns scattered steps into living, modular
              playbooks — with a total ease of mind.
            </p>
            <div className="mt-5 flex gap-2">
              {["X", "in", "gh"].map((s) => (
                <a
                  key={s}
                  href="#top"
                  aria-label={s}
                  className="grid size-9 cursor-pointer place-items-center rounded-xl border border-[var(--color-line)] bg-[var(--color-page)] text-[12px] font-bold text-[var(--color-ink-soft)] transition-all hover:-translate-y-0.5 hover:text-[var(--color-ink)]"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="step-tag text-[var(--color-ink-soft)]">{c.title}</h4>
              <ul className="mt-3 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="cursor-pointer text-[13px] text-[var(--color-ink)] transition-colors hover:text-[color:var(--color-primary)]"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-3 px-1 text-[12px] text-[var(--color-ink-soft)] sm:flex-row">
          <p>© {new Date().getFullYear()} Script Labs. All rights reserved.</p>
          <p className="font-mono">Built tile by tile · Bento Box Grid</p>
        </div>
      </div>
    </footer>
  )
}

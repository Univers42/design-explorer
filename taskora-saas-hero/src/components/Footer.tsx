const COLS = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Changelog", "Roadmap", "Integrations"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Press", "Contact"],
  },
  {
    title: "Resources",
    links: ["Docs", "Help center", "Community", "Status", "API"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Security", "DPA", "Cookies"],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-ink bg-paper">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          {/* Brand block */}
          <div className="col-span-2 md:col-span-4">
            <a href="#home" className="flex cursor-pointer items-center gap-2.5">
              <span className="grid size-7 place-items-center bg-accent">
                <span className="block size-2 bg-white" />
              </span>
              <span className="text-lg font-extrabold tracking-swiss">Taskora</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-mute">
              The Swiss-precision workspace for teams who value clarity over chaos.
            </p>
          </div>

          {COLS.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <p className="label text-mute">{c.title}</p>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="cursor-pointer text-sm text-ink-2 transition-colors hover:text-accent"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-hair pt-6 sm:flex-row sm:items-center">
          <p className="label text-mute">© 2026 Taskora Inc. — Built on a grid.</p>
          <p className="label text-mute">Made with Swiss precision</p>
        </div>
      </div>
    </footer>
  )
}

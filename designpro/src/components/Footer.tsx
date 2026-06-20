const COLS = [
  {
    head: "Program",
    links: ["About", "Courses", "Instructors", "Enrollment"],
    hrefs: ["#about", "#courses", "#instructors", "#pricing"],
  },
  {
    head: "Read",
    links: ["Journal", "Testimonials", "Marginalia (FAQ)", "The Method"],
    hrefs: ["#journal", "#testimonials", "#faq", "#about"],
  },
  {
    head: "Contact",
    links: ["Apply", "hello@designpro.studio", "Press kit", "Careers"],
    hrefs: ["#apply", "#apply", "#top", "#top"],
  },
]

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 border-b border-ink pb-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="group flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-ink">
                <span className="h-3 w-3 rounded-full bg-ink" />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">
                DesignPro
              </span>
            </a>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-pencil">
              The product design academy that reads like a journal. Ink on paper,
              made to be revisited.
            </p>
          </div>

          {COLS.map((c) => (
            <div key={c.head}>
              <h3 className="label">{c.head}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l, i) => (
                  <li key={l}>
                    <a
                      href={c.hrefs[i]}
                      className="pen-link font-body text-[0.95rem] text-ink-2"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 font-mono text-[0.65rem] uppercase tracking-widest text-pencil sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} DesignPro Academy · Set in serif, printed in pixels</span>
          <span>Privacy · Terms · Made to be read</span>
        </div>
      </div>
    </footer>
  )
}

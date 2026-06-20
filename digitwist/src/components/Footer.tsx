const cols = [
  {
    title: "Product",
    links: ["Features", "Showcase", "Pricing", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Press"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Security", "Status"],
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-chan-r via-chan-g to-chan-b opacity-70" />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="glitch-hover inline-block font-mono text-lg font-bold uppercase tracking-[0.3em] text-white">
              Digi<span className="text-cyan">Twist</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              The AI website builder that designs at the speed of thought.
              Prompt it, twist it, ship it.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="glitch-hover cursor-pointer text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="font-mono text-xs text-white/40">
            © {new Date().getFullYear()} DigiTwist Labs. All channels reserved.
          </p>
          <p className="font-mono text-xs text-white/30">
            Built at the speed of thought · RGB / split / ship
          </p>
        </div>
      </div>
    </footer>
  )
}

import { NAV_LINKS } from "@/data"

export function Footer() {
  return (
    <footer className="px-4 pb-10 pt-6">
      <div className="mx-auto max-w-6xl">
        <div className="soft-raised p-8 sm:p-10" style={{ borderRadius: "1.75rem" }}>
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-xs">
              <a href="#top" className="flex items-center gap-2.5">
                <span
                  className="grid size-9 place-items-center rounded-2xl text-white"
                  style={{
                    background: "linear-gradient(145deg,#5b7cfa,#9b7cff)",
                    boxShadow: "4px 4px 9px rgba(120,135,170,0.45), -3px -3px 8px rgba(255,255,255,0.9), inset 0 1px 0 rgba(255,255,255,0.5)",
                  }}
                >
                  <span className="font-display text-lg font-extrabold">N</span>
                </span>
                <span className="font-display text-lg font-extrabold text-ink">Nimbus</span>
              </a>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                The soft studio for digital reality. Work fast. Live slow.
              </p>
            </div>

            <nav className="flex flex-wrap gap-x-10 gap-y-4">
              <div className="flex flex-col gap-3">
                <p className="font-display text-sm font-extrabold text-ink">Explore</p>
                {NAV_LINKS.map((l) => (
                  <a key={l.href} href={l.href} className="text-sm text-ink-soft transition-colors hover:text-ink">
                    {l.label}
                  </a>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <p className="font-display text-sm font-extrabold text-ink">Company</p>
                {["About", "Journal", "Careers", "Contact"].map((l) => (
                  <a
                    key={l}
                    href={l === "Contact" ? "#contact" : "#top"}
                    className="text-sm text-ink-soft transition-colors hover:text-ink"
                  >
                    {l}
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 text-sm text-ink-muted sm:flex-row" style={{ borderColor: "rgba(166,178,201,0.4)" }}>
            <p>© {new Date().getFullYear()} Nimbus Studio. Softly made.</p>
            <div className="flex items-center gap-5">
              <a href="#top" className="transition-colors hover:text-ink">Privacy</a>
              <a href="#top" className="transition-colors hover:text-ink">Terms</a>
              <span className="flex items-center gap-1.5">
                <span className="inline-block size-2 rounded-full" style={{ background: "#34c79a", boxShadow: "0 0 0 3px rgba(52,199,154,0.25)" }} />
                All systems soft
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

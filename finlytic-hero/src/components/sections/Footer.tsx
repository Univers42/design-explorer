import { Mark } from "@/components/Mark"
import { navLinks } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-alt)] px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="brass-rule mb-12 w-full">
          <span className="font-label text-base tracking-[0.4em]">❦</span>
        </div>

        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Mark className="h-9 w-9" />
              <span className="font-label text-lg font-semibold tracking-[0.22em] text-[var(--fg)]">
                FINLYTIC
              </span>
            </div>
            <p className="mt-5 max-w-sm font-body text-[var(--muted-fg)]">
              An instrument of scholarship for the modern operator — the AI agent that
              keeps your house in order while you attend to what compounds.
            </p>
          </div>

          <nav>
            <p className="font-label text-[0.62rem] uppercase tracking-[0.24em] text-[var(--accent-brass)]">
              The Halls
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => go(l.href)}
                    className="cursor-pointer font-body text-[var(--fg)]/80 transition-colors hover:text-[var(--accent-brass)]"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav>
            <p className="font-label text-[0.62rem] uppercase tracking-[0.24em] text-[var(--accent-brass)]">
              The Record
            </p>
            <ul className="mt-4 space-y-2.5">
              {["Charter", "Privacy", "Terms", "Status"].map((l) => (
                <li key={l}>
                  <a
                    href="#top"
                    onClick={(e) => {
                      e.preventDefault()
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }}
                    className="cursor-pointer font-body text-[var(--fg)]/80 transition-colors hover:text-[var(--accent-brass)]"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-6 sm:flex-row">
          <p className="font-label text-[0.62rem] uppercase tracking-[0.2em] text-[var(--muted-fg)]">
            © MMXXVI Finlytic · All rights reserved
          </p>
          <p className="font-body text-sm italic text-[var(--muted-fg)]">
            “Scientia est potentia.”
          </p>
        </div>
      </div>
    </footer>
  )
}

import { navLinks } from "@/data"

export function Footer() {
  const year = new Date().getFullYear()
  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-night-950">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="aurora-cta grid size-10 place-items-center rounded-full text-[11px] font-bold tracking-tight text-white">
                AX
              </span>
              <span className="text-lg font-semibold tracking-tight text-ink">Axion Studio</span>
            </div>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-ink-dim">
              An aurora-grade design agency for brands ready to dominate their category online.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={go(l.href)}
                className="text-sm text-ink-dim transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#connect"
              onClick={go("#connect")}
              className="text-sm text-ink-dim transition-colors hover:text-ink"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-ink-faint sm:flex-row sm:items-center">
          <p>© {year} Axion Studio. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Crafted in
            <span className="text-aurora font-medium">Aurora UI</span>
          </p>
        </div>
      </div>

      {/* subtle aurora glow line */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-aurora-violet to-transparent opacity-60"
      />
    </footer>
  )
}

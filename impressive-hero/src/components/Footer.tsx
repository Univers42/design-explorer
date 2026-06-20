import { navLinks } from "@/data"

export default function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative overflow-hidden border-t border-[rgba(0,240,255,0.18)] bg-[#07051a] px-5 py-12 sm:px-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px scanline-divider" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
        <div className="text-center md:text-left">
          <div className="font-display text-2xl font-black tracking-[0.32em] neon-cyan">
            VEX
          </div>
          <p className="mt-3 max-w-xs font-mono-rf text-xs text-muted-foreground">
            Retro-futurist venture studio. Backing visionaries racing toward
            2049 — neon-soaked conviction capital.
          </p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="font-mono-rf text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-cyan cursor-pointer"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#contact")}
            className="font-mono-rf text-[11px] uppercase tracking-[0.2em] text-pink transition-colors hover:text-cyan cursor-pointer"
          >
            Start a Chat
          </button>
        </nav>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-[rgba(0,240,255,0.12)] pt-6 sm:flex-row">
        <p className="font-mono-rf text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
          © {new Date().getFullYear()} VEX SYSTEMS · BUILT IN THE FUTURE TENSE
        </p>
        <p className="font-mono-rf text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
          SIGNAL ▸ 2049 ▸ ONLINE
        </p>
      </div>
    </footer>
  )
}

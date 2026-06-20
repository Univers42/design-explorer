import { NAV_LINKS } from "@/data"

export default function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t border-border bg-black">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-md border border-border bg-surface-1">
                <span className="h-2 w-2 rounded-full bg-gold glow-gold" />
              </span>
              <span className="font-serif text-2xl leading-none tracking-tight">
                VANTA
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The OLED-native cinematic studio. Direct, grade and ship reels that
              glow against true black.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-10 gap-y-3">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} VANTA Studio. Rendered in the dark.</p>
          <p className="font-mono uppercase tracking-[0.18em]">
            #000000 · OLED tuned
          </p>
        </div>
      </div>
    </footer>
  )
}

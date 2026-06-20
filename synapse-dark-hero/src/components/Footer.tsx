import { Zap } from "lucide-react"
import { navLinks } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative overflow-hidden border-t border-vapor-purple/25 bg-vapor-ink/60 py-14">
      <div className="absolute inset-x-0 bottom-0 h-24">
        <div className="vapor-grid absolute inset-0 opacity-60" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <span className="grid size-8 place-items-center rounded-md bg-gradient-to-br from-vapor-pink to-vapor-cyan text-vapor-ink neon-ring">
                <Zap className="size-4" strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-medium tracking-tight text-white">
                Synapse
              </span>
            </div>
            <p className="mt-3 max-w-xs font-mono text-xs leading-relaxed text-muted-foreground">
              Where innovation meets execution. Built for teams who ship at the
              speed of light.
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navLinks.map((l) => (
              <button
                key={l.label}
                onClick={() => go(l.href)}
                className="cursor-pointer font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-vapor-cyan"
              >
                {l.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-vapor-purple/20 pt-6 text-center md:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} Synapse Systems — All signals reserved
          </p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-vapor-pink/70">
            ＳＹＮＡＰＳＥ
          </p>
        </div>
      </div>
    </footer>
  )
}

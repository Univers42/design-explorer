import { Sparkles } from "lucide-react"
import { NAV } from "@/data"

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--color-line)]">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-xl bg-[var(--color-ai)]/15 text-[var(--color-ai-soft)] ring-1 ring-[var(--color-ai)]/40">
                <Sparkles className="size-4" />
              </span>
              <span className="font-[var(--font-display)] text-[15px] font-semibold tracking-tight text-[var(--color-ink)]">
                Coder<span className="text-[var(--color-ai-soft)]">Crest</span>
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-[var(--color-ink-dim)]">
              The vision of engineering is human + AI. Map, track, and close your
              talent gaps for a GenAI world.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="cursor-pointer text-sm text-[var(--color-ink-dim)] transition-colors hover:text-[var(--color-ink)]"
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-line)] pt-6 text-xs text-[var(--color-ink-mute)] sm:flex-row">
          <span className="font-[var(--font-mono)]">© {new Date().getFullYear()} CoderCrest · talent intelligence</span>
          <span className="flex items-center gap-2 font-[var(--font-mono)]">
            <span className="cc-live" /> all systems streaming
          </span>
        </div>
      </div>
    </footer>
  )
}

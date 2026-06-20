import { Command } from "lucide-react"
import { NAV_LINKS, NAV_RIGHT } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t border-[--color-line] bg-[--color-surface]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-[9px] bg-[--color-ai] text-white">
                <Command className="size-4" strokeWidth={2.2} />
              </span>
              <span className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-[--color-ink]">
                Cognitra
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[--color-muted]">
              An AI-native automation platform. We engineer custom flows and
              personalized AI products for ambitious modern businesses.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[--color-ok]">
              <span className="status-ring inline-block h-2 w-2 rounded-full bg-[--color-ok]" />
              All agents operational
            </div>
          </div>

          <div className="flex flex-wrap gap-12">
            <nav className="flex flex-col gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[--color-faint]">
                Platform
              </span>
              {NAV_LINKS.map((l) => (
                <button
                  key={l.label}
                  onClick={() => go(l.href)}
                  className="cursor-pointer text-left text-sm text-[--color-muted] transition-colors hover:text-[--color-ink]"
                >
                  {l.label}
                </button>
              ))}
            </nav>
            <nav className="flex flex-col gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[--color-faint]">
                Company
              </span>
              {NAV_RIGHT.map((l) => (
                <button
                  key={l.label}
                  onClick={() => go(l.href)}
                  className="cursor-pointer text-left text-sm text-[--color-muted] transition-colors hover:text-[--color-ink]"
                >
                  {l.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[--color-line] pt-6 sm:flex-row">
          <p className="font-mono text-[11px] tracking-[0.08em] text-[--color-faint]">
            © {new Date().getFullYear()} COGNITRA — Scaling faster using AI
          </p>
          <p className="font-mono text-[11px] tracking-[0.08em] text-[--color-faint]">
            Built AI-native · SOC 2 Type II
          </p>
        </div>
      </div>
    </footer>
  )
}

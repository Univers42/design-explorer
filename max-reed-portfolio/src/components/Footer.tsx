import { Terminal, ArrowUp } from "lucide-react"

const SOCIALS = ["DRIBBBLE", "INSTAGRAM", "LINKEDIN", "X / TWITTER"]

export function Footer() {
  const toTop = () =>
    document.querySelector("#top")?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative border-t border-cyan/15 px-4 py-12 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center border border-cyan/50 bg-void chamfer-sm text-cyan box-glow-cyan">
                <Terminal className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span className="font-display text-sm font-bold tracking-[0.18em] text-ink">
                MAX<span className="text-cyan glow-cyan">_</span>REED
              </span>
            </div>
            <p className="mt-4 max-w-xs font-mono text-[12px] leading-[1.7] text-ink-dim">
              Independent creative operator. Sharp systems, web-ready products,
              story-first campaigns — built in London, shipped everywhere.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-2">
            {SOCIALS.map((s) => (
              <a
                key={s}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="link-cyber w-fit font-mono text-[12px] tracking-[0.14em] text-ink-dim transition-colors hover:text-cyan"
              >
                {s}
              </a>
            ))}
          </div>

          <button
            onClick={toTop}
            className="inline-flex cursor-pointer items-center gap-2 self-start border border-line-bright px-4 py-2.5 chamfer-sm font-mono text-[11px] tracking-[0.16em] text-ink transition-all hover:border-cyan hover:text-cyan"
          >
            <ArrowUp className="h-3.5 w-3.5" /> BACK_TO_TOP
          </button>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 font-mono text-[10px] tracking-[0.16em] text-ink-faint sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} MAX_REED // ALL RIGHTS RESERVED</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-blink bg-lime" /> SYSTEM ONLINE — GMT
          </span>
        </div>
      </div>
    </footer>
  )
}

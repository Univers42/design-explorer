import { useEffect, useState } from "react"
import { Menu, X, ChevronRight, ArrowUpRight, Hexagon } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 transition-all duration-300 md:px-6",
          scrolled &&
            "mt-2 border border-border-neon bg-void/80 backdrop-blur-xl shadow-[0_0_30px_rgba(0,240,255,0.12)]"
        )}
        style={scrolled ? { clipPath: "polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px)" } : undefined}
      >
        {/* Logo */}
        <button
          onClick={() => go("#hero")}
          className="group flex cursor-pointer items-center gap-2"
          aria-label="RIVR home"
        >
          <span className="relative grid size-9 place-items-center bg-neon-cyan text-void chamfer-sm">
            <Hexagon className="size-5" strokeWidth={2.4} />
          </span>
          <span className="font-display text-lg font-extrabold tracking-[0.25em] text-ink neon-text">
            RIVR
          </span>
        </button>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.label}
              onClick={() => go(l.href)}
              className="group inline-flex cursor-pointer items-center gap-1 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim transition-colors hover:text-neon-cyan focus-visible:text-neon-cyan focus-visible:outline-none"
            >
              {l.label}
              {l.label === "Economics" && (
                <ChevronRight className="size-3 transition-transform group-hover:translate-x-0.5" />
              )}
            </button>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => go("#contact")}
            className="group hidden cursor-pointer items-center gap-2 bg-neon-cyan py-2 pl-4 pr-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-void transition-all hover:shadow-[0_0_22px_rgba(0,240,255,0.6)] sm:inline-flex chamfer-sm"
          >
            Book Demo
            <span className="grid size-6 place-items-center bg-void/20 transition-transform group-hover:rotate-45">
              <ArrowUpRight className="size-3.5" />
            </span>
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 cursor-pointer place-items-center border border-border-neon bg-void/60 text-neon-cyan md:hidden chamfer-sm"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="mx-3 mt-2 border border-border-neon bg-void/95 p-2 backdrop-blur-xl md:hidden chamfer">
          {NAV_LINKS.map((l) => (
            <button
              key={l.label}
              onClick={() => go(l.href)}
              className="flex w-full cursor-pointer items-center justify-between px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-dim hover:bg-panel hover:text-neon-cyan"
            >
              {l.label}
              <ChevronRight className="size-4" />
            </button>
          ))}
          <button
            onClick={() => go("#contact")}
            className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 bg-neon-cyan px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-void chamfer-sm"
          >
            Book Demo <ArrowUpRight className="size-4" />
          </button>
        </div>
      )}
    </header>
  )
}

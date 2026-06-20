import { useEffect, useState } from "react"
import { Menu, X, Circle } from "lucide-react"
import { cn } from "@/lib/utils"
import { NAV_LINKS } from "@/data"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-y2k-ink/80 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex cursor-pointer items-center gap-2">
          <span className="relative grid size-8 place-items-center rounded-full bg-gradient-to-br from-y2k-cyan to-y2k-pink shadow-[0_0_18px_rgba(255,78,205,0.7)]">
            <Circle className="size-4 fill-white text-white" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-widest text-chrome">
            AURORA
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="cursor-pointer font-mono text-sm uppercase tracking-wider text-y2k-lilac/80 transition-colors hover:text-y2k-cyan hover:glow-cyan"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#signup"
            className="btn-y2k cursor-pointer rounded-full px-5 py-2 font-display text-xs font-bold uppercase tracking-wider text-white transition-transform hover:scale-105 active:scale-95"
          >
            Get started
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/5 text-white md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-y2k-ink/95 px-5 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-lg px-3 py-2 font-mono text-sm uppercase tracking-wider text-y2k-lilac/90 hover:bg-white/5 hover:text-y2k-cyan"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#signup"
              onClick={() => setOpen(false)}
              className="btn-y2k mt-1 cursor-pointer rounded-full px-5 py-3 text-center font-display text-xs font-bold uppercase tracking-wider text-white"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

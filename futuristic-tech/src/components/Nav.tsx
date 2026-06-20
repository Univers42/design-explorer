import { useEffect, useState } from "react"
import { Menu, X, ArrowRight, Triangle } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-neon-blue/30 bg-void/80 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10 lg:py-5">
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="group flex cursor-pointer items-center gap-2.5"
        >
          <span className="relative grid h-8 w-8 place-items-center rounded-sm border border-neon-cyan/60 bg-neon-cyan/10 shadow-[0_0_14px_rgba(21,240,255,0.5)]">
            <Triangle className="h-4 w-4 -rotate-0 fill-neon-cyan text-neon-cyan" />
          </span>
          <span className="font-display text-lg font-800 tracking-[0.18em] text-ink">
            NOVA<span className="neon-pink">//</span>DRIVE
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 rounded-full border border-neon-blue/30 bg-void/40 px-2 py-1.5 backdrop-blur-md lg:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-ink-dim transition-colors hover:bg-neon-cyan/10 hover:text-neon-cyan"
            >
              {l.label}
            </button>
          ))}
        </nav>

        {/* Desktop CTA */}
        <button
          onClick={() => go("#comms")}
          className="hidden cursor-pointer rounded-sm px-5 py-2 text-xs btn-neon lg:block"
        >
          Request access
        </button>

        {/* Hamburger */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="grid h-10 w-10 cursor-pointer place-items-center rounded-sm border border-neon-pink/50 bg-neon-pink/10 text-neon-pink lg:hidden"
        >
          {open ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
        </button>
      </div>

      {/* Mobile panel */}
      <div
        className={cn(
          "overflow-hidden border-b border-neon-blue/30 bg-void/95 backdrop-blur-xl transition-[max-height] duration-500 lg:hidden",
          open ? "max-h-[460px]" : "max-h-0",
        )}
        style={{ transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}
      >
        <div className="flex flex-col gap-1 px-5 pb-6 pt-3">
          {NAV_LINKS.map((l, i) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className={cn(
                "group flex cursor-pointer items-center justify-between rounded-sm px-3 py-3 font-mono text-sm uppercase tracking-[0.18em] text-ink-dim transition-all hover:bg-neon-cyan/10 hover:text-neon-cyan",
                open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
              )}
              style={{ transitionDelay: `${open ? i * 50 + 80 : 0}ms` }}
            >
              {l.label}
              <ArrowRight className="h-4 w-4 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-60" />
            </button>
          ))}
          <div className="mt-3 border-t border-neon-blue/20 pt-4">
            <button
              onClick={() => go("#comms")}
              className="w-full cursor-pointer rounded-sm px-5 py-3 text-xs btn-neon"
            >
              Request access
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

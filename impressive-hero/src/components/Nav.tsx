import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { navLinks } from "@/data"
import { cn } from "@/lib/utils"

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 md:px-10 md:pt-6">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-md px-4 py-2.5 transition-all duration-300",
          "rf-panel",
          scrolled ? "glow-cyan" : "shadow-[0_0_0_1px_rgba(0,240,255,0.15)]"
        )}
      >
        {/* Brand */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="font-display text-xl font-black tracking-[0.32em] text-white cursor-pointer select-none neon-cyan"
        >
          VEX
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="font-mono-rf text-[11px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-cyan cursor-pointer focus-visible:outline-none focus-visible:text-cyan"
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => go("#contact")}
            className="hidden font-mono-rf text-[11px] font-bold uppercase tracking-[0.2em] text-primary-foreground bg-cyan px-4 py-2 rounded-sm glow-cyan transition-transform hover:scale-[1.04] active:scale-95 cursor-pointer sm:inline-flex"
          >
            Start a Chat
          </button>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="grid h-9 w-9 place-items-center rounded-sm border border-[rgba(0,240,255,0.3)] text-cyan md:hidden cursor-pointer"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        className={cn(
          "mx-auto mt-2 max-w-6xl overflow-hidden rounded-md rf-panel transition-all duration-300 md:hidden",
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0 border-transparent"
        )}
      >
        <div className="flex flex-col p-2">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="rounded-sm px-4 py-3 text-left font-mono-rf text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:bg-secondary hover:text-cyan cursor-pointer"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#contact")}
            className="m-2 rounded-sm bg-cyan px-4 py-3 font-mono-rf text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground glow-cyan cursor-pointer"
          >
            Start a Chat
          </button>
        </div>
      </div>
    </header>
  )
}

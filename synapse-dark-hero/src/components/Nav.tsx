import { useEffect, useState } from "react"
import { Menu, X, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { navLinks } from "@/data"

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
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <nav
          className={cn(
            "flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300",
            scrolled ? "vapor-glass neon-ring" : "border border-transparent"
          )}
        >
          {/* Logo */}
          <button
            onClick={() => go("#top")}
            className="group flex cursor-pointer items-center gap-2"
            aria-label="Synapse home"
          >
            <span className="grid size-8 place-items-center rounded-md bg-gradient-to-br from-vapor-pink to-vapor-cyan text-vapor-ink neon-ring">
              <Zap className="size-4" strokeWidth={2.5} />
            </span>
            <span className="font-display text-lg font-medium tracking-tight text-white">
              Synapse
            </span>
          </button>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <li key={l.label}>
                <button
                  onClick={() => go(l.href)}
                  className={cn(
                    "relative cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-widest text-vapor-mint/0 transition-colors",
                    l.active
                      ? "vapor-gradient-border text-white"
                      : "text-muted-foreground hover:text-white",
                    l.strike && "line-through decoration-vapor-pink/70"
                  )}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={() => go("#contact")}
              className="hidden cursor-pointer rounded-full bg-gradient-to-r from-white to-vapor-mint px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-vapor-ink transition-transform hover:scale-[1.03] sm:inline-flex"
            >
              Get Started for Free
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid size-9 cursor-pointer place-items-center rounded-full vapor-glass text-white md:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="mt-2 rounded-2xl vapor-glass p-3 md:hidden">
            <ul className="flex flex-col gap-1">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => go(l.href)}
                    className={cn(
                      "w-full cursor-pointer rounded-lg px-3 py-2.5 text-left font-mono text-sm uppercase tracking-widest text-muted-foreground hover:bg-white/5 hover:text-white",
                      l.strike && "line-through decoration-vapor-pink/70"
                    )}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => go("#contact")}
                  className="mt-1 w-full cursor-pointer rounded-lg bg-gradient-to-r from-white to-vapor-mint px-3 py-2.5 font-mono text-sm font-bold uppercase tracking-wider text-vapor-ink"
                >
                  Get Started for Free
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}

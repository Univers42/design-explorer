import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { navItems } from "@/data"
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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto flex min-h-[42px] max-w-[1180px] items-center justify-between gap-4 px-4">
        <a
          href="#top"
          className="glass-pill focus-ring rounded-full px-3 py-[9px] text-[12px] uppercase tracking-[0.12em] text-ink"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          NIMBUS GRID
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link focus-ring rounded px-1">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="header-cta glass-pill focus-ring hidden rounded-full px-4 py-[9px] text-[12px] uppercase tracking-[0.06em] text-ink transition-all duration-200 hover:-translate-y-px hover:brightness-110 sm:inline-block"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Get Started
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="glass-pill focus-ring grid size-10 cursor-pointer place-items-center rounded-full text-ink md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-4 mt-2 md:hidden">
          <div className="layer-card elev-3 grid gap-1 rounded-2xl p-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="nav-link focus-ring rounded-lg px-3 py-2 hover:bg-glass"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-lg bg-accent-2 px-3 py-2 text-center text-[12px] uppercase tracking-[0.06em] text-bg"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

import { useEffect, useState } from "react"
import { Menu, X, TerminalSquare } from "lucide-react"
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
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-500 sm:px-6 md:px-10",
          scrolled ? "py-3" : "py-5 md:py-6"
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          data-magnetic
          className="animate-blur-fade-up flex items-center gap-2.5 font-mono text-base font-extrabold tracking-tight"
          style={{ animationDelay: "0ms" }}
        >
          <span className="grid size-8 place-items-center rounded-lg bg-acid text-bg shadow-[0_0_22px_rgba(173,255,47,0.45)]">
            <TerminalSquare className="size-4.5" strokeWidth={2.5} />
          </span>
          <span>
            cursor<span className="text-acid">.dev</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full liquid-glass px-2 py-1.5 lg:flex">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
              data-magnetic
              className="animate-blur-fade-up rounded-full px-4 py-1.5 font-mono text-sm text-muted transition-colors hover:text-fg"
              style={{ animationDelay: `${100 + i * 60}ms` }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault()
              go("#pricing")
            }}
            data-magnetic
            className="animate-blur-fade-up hidden rounded-full bg-acid px-5 py-2 font-mono text-sm font-bold text-bg shadow-[0_0_24px_rgba(173,255,47,0.4)] transition-shadow hover:shadow-[0_0_40px_rgba(173,255,47,0.6)] sm:block"
            style={{ animationDelay: "360ms" }}
          >
            Get started
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="animate-blur-fade-up grid size-10 place-items-center rounded-full liquid-glass lg:hidden"
            style={{ animationDelay: "360ms" }}
          >
            <span className="relative block size-5">
              <Menu
                className={cn(
                  "absolute inset-0 size-5 transition-all duration-500 ease-out",
                  open ? "scale-50 rotate-180 opacity-0" : "opacity-100"
                )}
              />
              <X
                className={cn(
                  "absolute inset-0 size-5 transition-all duration-500 ease-out",
                  open ? "opacity-100" : "scale-50 -rotate-180 opacity-0"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        className={cn(
          "absolute inset-x-3 top-[68px] z-40 origin-top rounded-2xl border border-line bg-bg-soft/95 p-3 shadow-2xl backdrop-blur-lg transition-all duration-500 ease-out lg:hidden",
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        )}
      >
        {navLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={(e) => {
              e.preventDefault()
              go(l.href)
            }}
            className="block rounded-xl px-4 py-3 font-mono text-sm text-muted transition-colors hover:bg-surface hover:text-fg"
          >
            {l.label}
          </a>
        ))}
        <a
          href="#pricing"
          onClick={(e) => {
            e.preventDefault()
            go("#pricing")
          }}
          className="mt-2 block rounded-xl bg-acid px-4 py-3 text-center font-mono text-sm font-bold text-bg"
        >
          Get started
        </a>
      </div>
    </header>
  )
}

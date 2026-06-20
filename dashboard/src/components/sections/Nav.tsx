import { useEffect, useState } from "react"
import { Menu, X, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { navLinks } from "@/data"
import { cn } from "@/lib/utils"

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <nav
          className={cn(
            "block flex items-center justify-between gap-4 bg-paper px-4 py-3 transition-all",
            scrolled ? "block-sm" : ""
          )}
        >
          {/* logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
            className="flex shrink-0 items-center gap-2"
            aria-label="PULSE home"
          >
            <span className="flex size-10 items-center justify-center rounded-xl border-[3px] border-ink bg-neon">
              <Zap className="size-5 text-ink" strokeWidth={3} />
            </span>
            <span className="font-display text-2xl font-bold tracking-tight">
              PULSE
            </span>
          </a>

          {/* desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="cursor-pointer rounded-lg px-4 py-2 font-display text-sm font-semibold uppercase tracking-wide transition-colors hover:bg-sun"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <Button variant="ghost" size="sm" onClick={() => go("#faq")}>
              Sign in
            </Button>
            <Button variant="pink" size="sm" onClick={() => go("#pricing")}>
              Launch event
            </Button>
          </div>

          {/* mobile toggle */}
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X strokeWidth={3} /> : <Menu strokeWidth={3} />}
          </Button>
        </nav>

        {/* mobile menu */}
        {open && (
          <div className="block block-sm mt-3 bg-paper p-4 lg:hidden">
            <ul className="flex flex-col gap-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => go(l.href)}
                    className="w-full cursor-pointer rounded-lg border-[3px] border-ink bg-paper px-4 py-3 text-left font-display text-base font-bold uppercase tracking-wide transition-colors hover:bg-cyan"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => go("#faq")}>
                Sign in
              </Button>
              <Button variant="pink" onClick={() => go("#pricing")}>
                Launch
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

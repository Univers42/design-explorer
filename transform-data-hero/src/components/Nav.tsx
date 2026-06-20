import { useEffect, useState } from "react"
import { ChevronDown, Menu, X, Boxes } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { Button } from "@/components/ui/button"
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
    el?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6"
        )}
      >
        <div
          className={cn(
            "flex w-full items-center justify-between gap-4 rounded-2xl border-[3px] border-ink bg-white px-4 py-2.5 transition-shadow",
            scrolled ? "shadow-[6px_6px_0_0_var(--color-ink)]" : "shadow-[3px_3px_0_0_var(--color-ink)]"
          )}
        >
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
            className="font-display flex items-center gap-2 text-xl font-bold tracking-tight"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg border-[3px] border-ink bg-[var(--color-neon)]">
              <Boxes className="h-5 w-5" strokeWidth={2.5} />
            </span>
            Datablock
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="font-display inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[15px] font-medium tracking-tight transition-colors hover:bg-[var(--color-cyan)]"
                >
                  {l.label}
                  {l.label === "Features" && <ChevronDown className="h-4 w-4" strokeWidth={2.5} />}
                </button>
              </li>
            ))}
          </ul>

          {/* Right buttons */}
          <div className="hidden items-center gap-2 md:flex">
            <Button variant="paper" size="sm" onClick={() => go("#community")}>
              Sign Up
            </Button>
            <Button variant="ink" size="sm" onClick={() => go("#contact")}>
              Log In
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-lg border-[3px] border-ink bg-[var(--color-sun)] md:hidden"
          >
            {open ? <X className="h-5 w-5" strokeWidth={3} /> : <Menu className="h-5 w-5" strokeWidth={3} />}
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      {open && (
        <div className="mx-4 mt-3 md:hidden">
          <div className="block-card overflow-hidden p-2">
            <ul className="flex flex-col">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => go(l.href)}
                    className="font-display w-full rounded-lg px-4 py-3 text-left text-lg font-bold transition-colors hover:bg-[var(--color-neon)]"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-2 grid grid-cols-2 gap-2 px-1 pb-1">
              <Button variant="paper" onClick={() => go("#community")}>
                Sign Up
              </Button>
              <Button variant="ink" onClick={() => go("#contact")}>
                Log In
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

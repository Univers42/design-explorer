import { useEffect, useState } from "react"
import { Menu, X, ArrowRight } from "lucide-react"
import { LogoIcon } from "@/components/LogoIcon"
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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "px-3 pt-3" : "px-0 pt-0"
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-[88rem] items-center justify-between transition-all duration-500",
          scrolled
            ? "glass-strong rounded-full px-5 py-3"
            : "rounded-none px-6 py-5"
        )}
      >
        <a href="#top" className="flex cursor-pointer items-center gap-2">
          <LogoIcon className="h-7 w-7 text-foreground" />
          <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Halo
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="cursor-pointer text-base font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#join"
            className="liquid-btn hidden cursor-pointer items-center gap-2 rounded-full bg-foreground px-7 py-2.5 text-base font-medium text-primary-foreground transition-colors duration-300 hover:bg-foreground/90 sm:inline-flex"
          >
            Open Wallet
            <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="glass flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-foreground transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        className={cn(
          "mx-3 overflow-hidden transition-all duration-500 md:hidden",
          open ? "mt-2 max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="glass-strong flex flex-col gap-1 rounded-3xl p-4">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="cursor-pointer rounded-2xl px-4 py-3 text-base font-medium text-foreground transition-colors duration-300 hover:bg-white/50"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#join"
            onClick={() => setOpen(false)}
            className="liquid-btn mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3 text-base font-medium text-primary-foreground"
          >
            Open Wallet <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  )
}

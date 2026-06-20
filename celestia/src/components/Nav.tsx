import { useEffect, useState } from "react"
import { Menu, X, Radar } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { Button } from "@/components/ui/button"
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

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-void/85 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            go("#top")
          }}
          className="group flex items-center gap-2.5 cursor-pointer"
        >
          <span className="relative grid size-8 place-items-center border border-hud/60 chamfer">
            <Radar className="size-4 text-hud anim-flicker" />
            <span className="absolute inset-0 -z-10 bg-hud/10 blur-sm" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-[0.22em] text-ink glow-text-soft">
            CELESTIA
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer px-3 py-2 font-mono text-[11px] font-medium tracking-[0.2em] text-ink-dim uppercase transition-colors hover:text-hud focus-visible:text-hud focus-visible:outline-none"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button size="sm" onClick={() => go("#comms")}>
            Request Access
          </Button>
        </div>

        <button
          className="grid size-10 place-items-center border border-line text-hud cursor-pointer md:hidden chamfer"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-void/95 backdrop-blur-md md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-5 py-4">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer border-b border-line/60 py-3 text-left font-mono text-xs tracking-[0.2em] text-ink-dim uppercase last:border-b-0 hover:text-hud"
              >
                {l.label}
              </button>
            ))}
            <Button className="mt-4" onClick={() => go("#comms")}>
              Request Access
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

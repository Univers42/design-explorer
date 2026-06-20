import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export default function Nav() {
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
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-border bg-black/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="group flex cursor-pointer items-center gap-2.5"
        >
          <span className="grid h-7 w-7 place-items-center rounded-md border border-border bg-surface-1">
            <span className="h-2 w-2 rounded-full bg-gold glow-gold pulse-dot" />
          </span>
          <span className="font-serif text-2xl leading-none tracking-tight">
            VANTA
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden md:block">
          <button
            onClick={() => go("#contact")}
            className="ring-glow-gold cursor-pointer rounded-md bg-gold px-5 py-2 text-sm font-semibold text-black transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Request access
          </button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="cursor-pointer rounded-md border border-border bg-surface-1 p-2 text-foreground md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-black/95 px-5 pb-6 pt-2 backdrop-blur-xl md:hidden">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="block w-full cursor-pointer py-3 text-left font-mono text-sm uppercase tracking-wider text-muted-foreground hover:text-foreground"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#contact")}
            className="mt-3 w-full cursor-pointer rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-black"
          >
            Request access
          </button>
        </div>
      )}
    </header>
  )
}

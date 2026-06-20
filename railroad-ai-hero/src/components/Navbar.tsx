import { useEffect, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Preview", href: "#preview" },
  { label: "Features", href: "#features" },
  { label: "Configure", href: "#configure" },
  { label: "FAQ", href: "#faq" },
]

export function Navbar() {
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
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6 lg:px-10">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2.5 transition-all duration-300 sm:px-4",
          scrolled
            ? "bg-white/80 shadow-[0_12px_30px_-12px_rgba(20,28,45,0.35)] backdrop-blur-xl"
            : "bg-white/55 backdrop-blur-md"
        )}
        style={{ border: "1px solid rgba(255,255,255,0.7)" }}
      >
        {/* logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex cursor-pointer items-center gap-2 pl-2 font-display text-lg font-bold tracking-tight text-ink"
        >
          <span className="grid size-7 place-items-center rounded-lg bg-ink text-white shadow-[0_4px_10px_-3px_rgba(20,28,45,0.6)]">
            <span className="font-mono text-xs font-bold">R</span>
          </span>
          Railroad<span className="text-hotspot">.ai</span>
        </button>

        {/* center pill links */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full bg-canvas/80 p-1 shadow-[inset_2px_2px_5px_#d2d5da,inset_-2px_-2px_5px_#ffffff] md:flex">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer rounded-full px-4 py-1.5 font-display text-sm font-medium text-ink-soft transition-colors hover:bg-white hover:text-ink"
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* right CTA */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => go("#configure")}
            className="hidden cursor-pointer items-center gap-1 rounded-full bg-ink px-4 py-2 font-display text-sm font-semibold text-white shadow-[0_8px_18px_-8px_rgba(20,28,45,0.8)] transition-transform hover:scale-[1.03] active:scale-95 sm:flex"
          >
            Get Started <ArrowUpRight className="size-4" />
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="grid size-9 cursor-pointer place-items-center rounded-full bg-canvas text-ink shadow-[3px_3px_8px_#d2d5da,-3px_-3px_8px_#ffffff] md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {/* mobile sheet */}
      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/70 bg-white/90 p-3 shadow-pop backdrop-blur-xl md:hidden">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="block w-full cursor-pointer rounded-2xl px-4 py-3 text-left font-display font-medium text-ink hover:bg-canvas"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#configure")}
            className="mt-1 flex w-full cursor-pointer items-center justify-center gap-1 rounded-2xl bg-ink px-4 py-3 font-display font-semibold text-white"
          >
            Get Started <ArrowUpRight className="size-4" />
          </button>
        </div>
      )}
    </header>
  )
}

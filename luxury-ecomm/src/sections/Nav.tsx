import { useEffect, useState } from "react"
import { Menu, Search, ShoppingBag, User, X } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Collection", href: "#collection" },
  { label: "Atelier", href: "#atelier" },
  { label: "The Journal", href: "#journal" },
  { label: "Membership", href: "#membership" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      {/* Masthead ticker */}
      <div className="relative z-40 overflow-hidden bg-ink text-paper">
        <div className="ticker py-2 text-[0.66rem]" style={{ fontFamily: "var(--font-mono)" }}>
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex shrink-0">
              {[
                "THE EDITORIAL ISSUE — AUTUMN",
                "COMPLIMENTARY WORLDWIDE SHIPPING",
                "MADE-TO-MEASURE NOW BOOKING",
                "VOL. XII · No. 38",
                "PARIS · FLORENCE",
              ].map((t) => (
                <span key={t} className="mx-6 tracking-[0.28em] uppercase">
                  {t} <span className="text-accent">◆</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-colors duration-300",
          scrolled
            ? "border-rule bg-paper/95 backdrop-blur-sm"
            : "border-rule-faint bg-paper"
        )}
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-3.5 sm:px-6 lg:px-10">
          {/* Left: nav links (desktop) */}
          <nav className="hidden items-center gap-7 md:flex">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="ed-link cursor-pointer text-[0.8rem] font-medium tracking-wide text-ink-soft hover:text-ink"
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* Hamburger (mobile) */}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex cursor-pointer items-center justify-self-start text-ink md:hidden"
          >
            {open ? <Menu size={22} /> : <Menu size={22} />}
          </button>

          {/* Center: masthead logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="cursor-pointer justify-self-center text-center leading-none"
          >
            <span className="block font-display text-2xl font-black tracking-tight text-ink sm:text-3xl">
              MAISON ÉCLAT
            </span>
            <span className="folio mt-0.5 block">Vol. XII · The Editorial Issue</span>
          </button>

          {/* Right: utilities */}
          <div className="flex items-center justify-end gap-4 text-ink">
            <button aria-label="Search" className="hidden cursor-pointer hover:text-accent sm:block">
              <Search size={19} />
            </button>
            <button aria-label="Account" className="hidden cursor-pointer hover:text-accent sm:block">
              <User size={19} />
            </button>
            <button
              onClick={() => go("#collection")}
              aria-label="Bag"
              className="relative cursor-pointer hover:text-accent"
            >
              <ShoppingBag size={19} />
              <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center bg-accent text-[0.55rem] font-bold text-white">
                3
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 flex flex-col bg-paper transition-opacity duration-500 md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="flex items-center justify-between border-b border-rule px-5 py-4">
          <span className="font-display text-xl font-black">MAISON ÉCLAT</span>
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="cursor-pointer">
            <X size={24} />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-3 px-6">
          {LINKS.map((l, i) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="group flex items-baseline gap-4 border-b border-rule-faint py-3 text-left"
            >
              <span className="folio">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-4xl font-bold text-ink transition-colors group-hover:text-accent">
                {l.label}
              </span>
            </button>
          ))}
        </nav>
      </div>
    </>
  )
}

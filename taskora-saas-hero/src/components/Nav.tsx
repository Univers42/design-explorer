import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Company", href: "#company" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        scrolled
          ? "border-white/15 bg-ink/90 backdrop-blur-sm"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8">
        {/* Logo — Swiss bauhaus mark: solid square + wordmark */}
        <a
          href="#home"
          className="group flex cursor-pointer items-center gap-2.5 text-paper"
          aria-label="Taskora home"
        >
          <span className="grid size-7 place-items-center bg-accent">
            <span className="block size-2 bg-white" />
          </span>
          <span className="text-[17px] font-extrabold tracking-swiss">Taskora</span>
        </a>

        {/* Centered links (desktop) */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="label cursor-pointer text-white/70 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Auth (desktop) */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#contact"
            className="label cursor-pointer border border-white/20 px-4 py-2 text-white/80 transition-colors hover:border-white hover:text-white"
          >
            Sign Up
          </a>
          <a
            href="#contact"
            className="label cursor-pointer bg-white px-4 py-2 text-ink transition-transform duration-200 hover:-translate-y-0.5"
          >
            Sign In
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="grid size-10 cursor-pointer place-items-center border border-white/20 text-paper md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile drawer — flat ink panel, sharp, no glass */}
      <div
        className={cn(
          "overflow-hidden border-t border-white/10 bg-ink md:hidden",
          open ? "max-h-[80vh]" : "max-h-0 border-t-transparent"
        )}
        style={{ transition: "max-height 250ms ease" }}
      >
        <nav className="mx-auto grid max-w-[1280px] gap-px bg-white/10 px-5 py-px sm:px-8">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="label bg-ink px-1 py-4 text-white/80 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-3 px-5 py-5 sm:px-8">
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="label cursor-pointer border border-white/25 px-4 py-3 text-center text-white/80"
          >
            Sign Up
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="label cursor-pointer bg-white px-4 py-3 text-center text-ink"
          >
            Sign In
          </a>
        </div>
      </div>
    </header>
  )
}

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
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

  // Lock body scroll when the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-white/10 bg-[#0e0c0a]/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-brass"
          aria-label="Qelora — home"
        >
          <span className="grid size-8 place-items-center rounded-sm border border-brass/50 font-display text-sm text-brass transition-colors group-hover:bg-brass group-hover:text-ink">
            Q
          </span>
          <span className="font-display text-lg tracking-[0.3em] text-bone">
            QELORA
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm tracking-wide text-bone/70 transition-colors hover:text-bone after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-brass after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex h-9 cursor-pointer items-center rounded-sm border border-brass/60 px-5 text-sm tracking-wide text-brass transition-all hover:bg-brass hover:text-ink focus-visible:ring-2 focus-visible:ring-brass focus-visible:outline-none"
          >
            Enquire
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="grid size-10 cursor-pointer place-items-center rounded-sm text-bone transition-colors hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-brass focus-visible:outline-none md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile sheet */}
      <div
        className={cn(
          "overflow-hidden border-t border-white/10 bg-[#0e0c0a]/95 backdrop-blur-xl transition-[max-height] duration-500 md:hidden",
          open ? "max-h-96" : "max-h-0 border-t-transparent"
        )}
      >
        <ul className="flex flex-col gap-1 px-5 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-sm px-3 py-3 text-base tracking-wide text-bone/80 transition-colors hover:bg-white/5 hover:text-bone"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-sm border border-brass/60 px-3 py-3 text-center text-base tracking-wide text-brass transition-colors hover:bg-brass hover:text-ink"
            >
              Enquire
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

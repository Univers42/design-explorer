import { useEffect, useState } from "react"
import { Menu, X, Search } from "lucide-react"
import { Logo } from "./Logo"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        className={cn(
          "tex-brushed tex-noise sk-raised w-full rounded-[1.25rem] border border-black/10 transition-all duration-500 ease-in-out",
          scrolled ? "max-w-3xl" : "max-w-6xl"
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between gap-4 transition-all duration-500",
            scrolled ? "px-3 py-1.5" : "px-4 py-2"
          )}
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="cursor-pointer rounded-xl px-1 outline-none focus-visible:ring-2 focus-visible:ring-brass"
            aria-label="NexaCore — back to top"
          >
            <Logo />
          </button>

          <div className={cn("hidden items-center md:flex", scrolled ? "gap-0" : "gap-1")}>
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className={cn(
                  "cursor-pointer rounded-xl text-sm font-medium text-foreground/80 transition-all hover:bg-black/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass",
                  scrolled ? "px-2.5 py-1.5" : "px-3.5 py-2"
                )}
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              aria-label="Search"
              className="grid size-10 cursor-pointer place-items-center rounded-xl text-foreground/70 transition hover:bg-black/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass sk-inset"
            >
              <Search size={18} />
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                go("#contact")
              }}
              className="grad-brass sk-gloss sk-key tex-noise hidden cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold text-[#2a1d09] transition active:translate-y-px active:sk-key-press sm:inline-block"
            >
              Contact
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 cursor-pointer place-items-center rounded-xl text-foreground transition hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass md:hidden sk-inset"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="flex flex-col gap-1 border-t border-black/10 px-3 pb-3 pt-2 md:hidden">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer rounded-xl px-3 py-2.5 text-center text-sm font-medium text-foreground/80 transition hover:bg-black/5 hover:text-foreground"
              >
                {l.label}
              </button>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                go("#contact")
              }}
              className="grad-brass sk-gloss sk-key mt-1 cursor-pointer rounded-xl px-5 py-3 text-center text-sm font-semibold text-[#2a1d09]"
            >
              Contact
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}

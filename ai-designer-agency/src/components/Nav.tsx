import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-white",
        scrolled ? "border-b border-black" : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-4 md:px-8">
        <a
          href="#top"
          onClick={(e) => go(e, "#top")}
          className="flex items-baseline gap-2 transition-none hover:bg-black hover:text-white"
          aria-label="MONO home"
        >
          <span className="font-display text-2xl font-black tracking-tighter px-1">MONO</span>
          <span className="mono-label hidden sm:inline-block translate-y-[-1px]">/ AI DESIGN</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className="mono-label px-3 py-2 transition-none hover:bg-black hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          onClick={(e) => go(e, "#contact")}
          className="invert-hover-fill mono-label hidden px-5 py-3 lg:inline-block"
        >
          Start a Project
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="border border-black p-2 transition-none hover:bg-black hover:text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-black bg-white lg:hidden">
          <nav className="flex flex-col divide-y divide-black">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className="mono-label px-5 py-4 transition-none hover:bg-black hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => go(e, "#contact")}
              className="mono-label bg-black px-5 py-4 text-white transition-none hover:bg-white hover:text-black"
            >
              Start a Project →
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

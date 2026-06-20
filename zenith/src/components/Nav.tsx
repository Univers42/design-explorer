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

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
        scrolled
          ? "bg-white text-black border-b border-black"
          : "bg-transparent text-white border-b border-white/20"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="font-display text-2xl font-black tracking-[-0.05em]"
        >
          ZENITH
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="label cursor-pointer hover:opacity-100 opacity-70 transition-opacity"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#pricing")}
            className={cn(
              "label border-2 px-5 py-2.5 cursor-pointer transition-none",
              scrolled
                ? "border-black bg-black text-white hover:bg-white hover:text-black"
                : "border-white bg-white text-black hover:bg-transparent hover:text-white"
            )}
          >
            Get ZENITH
          </button>
        </div>

        <button
          aria-label="Toggle menu"
          className="md:hidden cursor-pointer"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-white text-black border-t border-black">
          <div className="flex flex-col divide-y divide-black">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="label py-5 px-6 text-left cursor-pointer hover:bg-black hover:text-white transition-none"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => go("#pricing")}
              className="label py-5 px-6 text-left bg-black text-white cursor-pointer"
            >
              Get ZENITH →
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { navLinks } from "@/data"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="pointer-events-none fixed top-6 left-1/2 z-50 w-[95%] max-w-5xl -translate-x-1/2">
      <nav
        className={cn(
          "pointer-events-auto flex items-center justify-between rounded-full border border-black/10 px-4 py-2.5 backdrop-blur-xl transition-all sm:px-5",
          scrolled ? "bg-white/75 shadow-lg shadow-black/5" : "bg-white/35"
        )}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-instrument cursor-pointer text-[28px] leading-none tracking-tight text-[#1a1a1a]"
          aria-label="dot. home"
        >
          dot.
        </button>

        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer font-sans text-[14px] text-[#1a1a1a] transition-opacity hover:opacity-60"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => go("#access")}
            className="group relative hidden overflow-hidden rounded-full bg-[#0871E7] px-5 py-2.5 font-sans text-[14px] text-white shadow-[inset_0_-4px_4px_rgba(255,255,255,0.39)] outline-1 -outline-offset-1 outline-[#0871E7] transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            <span
              aria-hidden="true"
              className="glint-top absolute top-[1px] left-[10%] h-4 w-[80%] rounded-[12px] transition-transform group-hover:scale-x-105"
            />
            <span className="relative">Link up</span>
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-black/10 bg-white/60 text-[#1a1a1a] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="pointer-events-auto mt-2 rounded-3xl border border-black/10 bg-white/90 p-3 shadow-xl shadow-black/5 backdrop-blur-xl md:hidden">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="block w-full cursor-pointer rounded-2xl px-4 py-3 text-left font-sans text-[15px] text-[#1a1a1a] hover:bg-[#0871E7]/10"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#access")}
            className="mt-1 w-full cursor-pointer rounded-full bg-[#0871E7] px-4 py-3 font-sans text-[15px] text-white shadow-[inset_0_-4px_4px_rgba(255,255,255,0.39)]"
          >
            Link up
          </button>
        </div>
      )}
    </div>
  )
}

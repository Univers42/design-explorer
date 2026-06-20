import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Loaders", href: "#showcase" },
  { label: "Materials", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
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

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <nav
        className={cn(
          "leather grain raise stitch mx-auto flex max-w-6xl items-center justify-between rounded-tactile px-4 py-3 transition-all md:px-6",
          scrolled ? "shadow-2xl" : ""
        )}
      >
        <button
          onClick={() => go("#top")}
          className="group flex cursor-pointer items-center gap-3"
          aria-label="LoomKit home"
        >
          <span className="brass bevel-brass tactile flex h-10 w-10 items-center justify-center rounded-xl text-lg font-black text-walnut">
            L
          </span>
          <span className="flex flex-col leading-none">
            <span className="emboss-brass font-serif text-xl italic text-brass-light">
              LoomKit
            </span>
            <span className="text-[9px] uppercase tracking-[0.32em] text-parchment/55">
              Loader Workshop
            </span>
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="tactile cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-parchment/85 hover:bg-black/20 hover:text-brass-light"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#contact")}
            className="brass bevel-brass tactile ml-2 cursor-pointer rounded-xl px-5 py-2 text-sm font-bold text-walnut engrave-light"
          >
            Get the kit
          </button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="brushed inset-well tactile flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-walnut md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="leather grain raise mx-auto mt-2 max-w-6xl rounded-tactile p-3 md:hidden">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="tactile block w-full cursor-pointer rounded-lg px-4 py-3 text-left text-sm font-medium text-parchment/90 hover:bg-black/20 hover:text-brass-light"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#contact")}
            className="brass bevel-brass tactile mt-2 w-full cursor-pointer rounded-xl px-4 py-3 text-sm font-bold text-walnut engrave-light"
          >
            Get the kit
          </button>
        </div>
      )}
    </header>
  )
}

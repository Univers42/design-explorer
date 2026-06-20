import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Logo } from "./Logo"
import { PixelButton } from "./PixelButton"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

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

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-colors duration-150",
          scrolled
            ? "border-b-4 border-ink bg-void/95 backdrop-blur-[2px]"
            : "border-b-4 border-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          {/* Brand */}
          <a
            href="#top"
            className="group flex cursor-pointer items-center gap-3"
            aria-label="SpeakUp home"
          >
            <span className="grid size-9 place-items-center border-4 border-ink bg-coin pixel-shadow-sm md:size-10">
              <Logo className="size-5 md:size-6" color="#0b0420" />
            </span>
            <span className="font-pixel text-sm tracking-tight text-paper md:text-base">
              <span>SPEAK</span>
              <span className="text-coin">UP</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-terminal text-xl text-mist transition-colors hover:text-coin"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <PixelButton tone="red" asChildHref="#contact" className="px-5 py-2.5 text-[10px]">
              Begin a venture
            </PixelButton>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="grid size-10 cursor-pointer place-items-center border-4 border-ink bg-night text-paper pixel-shadow-sm pixel-press lg:hidden"
          >
            <Menu className="size-5" />
          </button>
        </nav>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-void dither lg:hidden">
          <div className="flex items-center justify-between border-b-4 border-ink px-5 py-4">
            <span className="font-pixel text-sm text-paper">
              SPEAK<span className="text-coin">UP</span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid size-10 cursor-pointer place-items-center border-4 border-ink bg-arcade-red text-paper pixel-shadow-sm pixel-press"
            >
              <X className="size-5" />
            </button>
          </div>
          <div className="flex flex-1 flex-col items-start justify-center gap-6 px-8">
            {NAV_LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-pixel text-base text-paper transition-colors hover:text-coin"
              >
                <span className="text-mist">{String(i + 1).padStart(2, "0")} </span>
                {l.label}
              </a>
            ))}
            <PixelButton
              tone="coin"
              asChildHref="#contact"
              onClick={() => setOpen(false)}
              className="mt-4"
            >
              Begin a venture
            </PixelButton>
          </div>
        </div>
      )}
    </header>
  )
}

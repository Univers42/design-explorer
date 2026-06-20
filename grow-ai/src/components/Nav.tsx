import { useEffect, useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/Logo"
import { cn } from "@/lib/utils"

type Item = { label: string; href: string; caret?: boolean }

const items: Item[] = [
  { label: "Features", href: "#features", caret: true },
  { label: "Solutions", href: "#how" },
  { label: "Plans", href: "#pricing" },
  { label: "Learning", href: "#faq", caret: true },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50">
      <div
        className={cn(
          "w-full transition-colors duration-300",
          scrolled ? "bg-background/70 backdrop-blur-xl" : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-8">
          {/* Left: logo */}
          <Logo />

          {/* Center: nav items */}
          <div className="hidden items-center gap-1 md:flex">
            {items.map((it) => (
              <a
                key={it.label}
                href={it.href}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-2 text-base text-foreground/90 outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                {it.label}
                {it.caret && <ChevronDown className="size-4 opacity-70" />}
              </a>
            ))}
          </div>

          {/* Right: sign up + mobile toggle */}
          <div className="flex items-center gap-2">
            <Button
              asChild
              variant="heroSecondary"
              size="sm"
              className="hidden rounded-full px-4 py-2 sm:inline-flex"
            >
              <a href="#start">Sign Up</a>
            </Button>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-foreground/90 outline-none transition-colors hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-ring/60 md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        {/* gradient divider */}
        <div className="mt-[3px] h-px w-full bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />
      </div>

      {/* Mobile sheet */}
      {open && (
        <div className="border-b border-white/10 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {items.map((it) => (
              <a
                key={it.label}
                href={it.href}
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-lg px-2 py-3 text-base text-foreground/90 transition-colors hover:bg-white/5"
              >
                {it.label}
              </a>
            ))}
            <Button
              asChild
              variant="hero"
              className="mt-3 w-full"
              onClick={() => setOpen(false)}
            >
              <a href="#start">Sign Up</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

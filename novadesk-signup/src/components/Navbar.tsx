import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NovaLogo } from "./Logo"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Spaces", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export function Navbar() {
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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-pill px-4 py-2.5 transition-all duration-300 sm:px-5",
          scrolled ? "spatial-window" : "glass border-white/10"
        )}
        style={{ borderRadius: 999 }}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="flex cursor-pointer items-center gap-2.5"
        >
          <NovaLogo size={26} />
          <span className="text-[15px] font-semibold tracking-tight">
            NovaDesk
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="gaze cursor-pointer rounded-pill px-4 py-2 text-sm text-foreground/75 transition-colors hover:bg-white/8 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm" onClick={() => go("#signup")}>
            Sign in
          </Button>
          <Button variant="default" size="sm" onClick={() => go("#signup")}>
            Get started
          </Button>
        </div>

        <button
          className="gaze flex size-10 cursor-pointer items-center justify-center rounded-pill text-foreground hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="spatial-window mx-auto mt-2 max-w-6xl rounded-3xl p-3 md:hidden">
          <div className="flex flex-col">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer rounded-2xl px-4 py-3 text-left text-sm text-foreground/80 transition-colors hover:bg-white/8"
              >
                {l.label}
              </button>
            ))}
            <Button
              variant="default"
              className="mt-2 w-full"
              onClick={() => go("#signup")}
            >
              Get started
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

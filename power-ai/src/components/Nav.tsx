import { useEffect, useState } from "react"
import { Zap, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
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

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-hero-ink/80 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/40"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-accent text-accent-foreground shadow-[0_6px_18px_-6px_var(--accent)]">
            <Zap className="size-4" fill="currentColor" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-hero-fg">
            Power<span className="text-accent">AI</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer rounded-md px-3 py-2 text-sm font-medium text-hero-fg/75 transition-colors hover:text-hero-fg focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/40"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => go("#signup")}
            className="cursor-pointer rounded-md px-3 py-2 text-sm font-semibold text-hero-fg/85 transition-colors hover:text-hero-fg focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/40"
          >
            Sign in
          </button>
          <Button size="sm" variant="cta" onClick={() => go("#signup")}>
            Start free
          </Button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="grid size-10 cursor-pointer place-items-center rounded-lg text-hero-fg focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/40 md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-hero-ink/95 px-5 pb-5 pt-2 backdrop-blur-xl md:hidden">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="block w-full cursor-pointer rounded-md px-3 py-3 text-left text-sm font-medium text-hero-fg/80 hover:bg-white/5"
            >
              {l.label}
            </button>
          ))}
          <Button
            className="mt-2 w-full"
            variant="cta"
            onClick={() => go("#signup")}
          >
            Start free
          </Button>
        </div>
      )}
    </header>
  )
}

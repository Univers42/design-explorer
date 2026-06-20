import { useEffect, useState } from "react"
import { Star, ChevronDown, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Solutions", href: "#features", caret: true },
  { label: "For Teams", href: "#showcase", caret: true },
  { label: "Pricing", href: "#pricing", caret: false },
  { label: "FAQ", href: "#faq", caret: false },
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
        "fixed inset-x-0 top-0 z-50 transition-all duration-200 ease-out",
        scrolled
          ? "border-b border-border/80 bg-white/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="group flex items-center gap-2"
        >
          <span className="pop grid size-8 place-items-center rounded-lg bg-primary text-white">
            <Star className="size-4 fill-white" />
          </span>
          <span className="text-lg font-semibold tracking-tight">Stellar.ai</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.label}
              onClick={() => go(l.href)}
              className="press group flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-sm text-zinc-600 hover:bg-secondary hover:text-foreground"
            >
              {l.label}
              {l.caret && (
                <ChevronDown className="size-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
              )}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm" onClick={() => go("#contact")}>
            Login
          </Button>
          <Button size="sm" onClick={() => go("#contact")}>
            Get started free
          </Button>
        </div>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="press grid size-10 cursor-pointer place-items-center rounded-full border border-border bg-white md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile sheet */}
      <div
        className={cn(
          "overflow-hidden border-border bg-white/95 backdrop-blur-xl transition-all duration-300 ease-out md:hidden",
          open ? "max-h-96 border-b" : "max-h-0"
        )}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {LINKS.map((l) => (
            <button
              key={l.label}
              onClick={() => go(l.href)}
              className="press rounded-xl px-4 py-3 text-left text-base font-medium hover:bg-secondary"
            >
              {l.label}
            </button>
          ))}
          <Button className="mt-2" onClick={() => go("#contact")}>
            Get started free
          </Button>
        </div>
      </div>
    </header>
  )
}

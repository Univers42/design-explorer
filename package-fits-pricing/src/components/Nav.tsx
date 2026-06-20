import { useEffect, useState } from "react"
import { Menu, X, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { label: "Plans", href: "#pricing" },
  { label: "Why Tilt", href: "#why" },
  { label: "Proof", href: "#proof" },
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
          ? "border-b border-foreground/10 bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent"
      )}
    >
      <nav className="shell flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-foreground"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-[var(--accent)]">
            <Sparkles className="size-4" />
          </span>
          Tilt
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <span className="live-dot size-2 rounded-full bg-[var(--success)]" />
            3 sprint slots left
          </span>
          <Button variant="cta" size="sm" onClick={() => go("#pricing")}>
            See plans
          </Button>
        </div>

        <button
          className="grid size-10 cursor-pointer place-items-center rounded-lg border border-foreground/10 text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-foreground/10 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="shell flex flex-col gap-1 py-4">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer rounded-lg px-4 py-3 text-left text-sm font-medium text-foreground hover:bg-muted"
              >
                {l.label}
              </button>
            ))}
            <Button variant="cta" className="mt-2" onClick={() => go("#pricing")}>
              See plans
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

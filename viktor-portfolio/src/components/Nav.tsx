import { useEffect, useState } from "react"
import { Menu, X, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const LINKS = [
  { href: "#features", label: "Why VK-01" },
  { href: "#process", label: "Process" },
  { href: "#proof", label: "Results" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Urgency / scarcity strip — limited-time conversion signal */}
      <div className="bg-secondary text-secondary-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium sm:text-sm">
          <Clock className="size-3.5 text-[var(--color-urgency)]" />
          <span className="font-mono">
            June cohort: <span className="text-[var(--color-urgency)] font-semibold">2 sprint slots left</span> — book your free audit this week.
          </span>
        </div>
      </div>

      <nav
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-border bg-background/85 backdrop-blur-md shadow-[0_8px_30px_-18px_rgba(11,17,32,0.35)]"
            : "border-transparent bg-background/0"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <button
            onClick={() => go("#top")}
            className="flex cursor-pointer items-center gap-2 outline-none focus-visible:ring-[3px] focus-visible:ring-accent/40 rounded-md"
            aria-label="Viktor-O home"
          >
            <span className="grid size-8 place-items-center rounded-md bg-primary font-display text-sm font-extrabold text-primary-foreground">
              V
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight">
              VIKTOR<span className="text-accent">-O</span>
            </span>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-accent/40"
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <span className="relative grid size-2 place-items-center">
                <span className="absolute inset-0 rounded-full bg-[var(--color-success)] animate-[pulse-ring_1.8s_ease-out_infinite]" />
                <span className="size-2 rounded-full bg-[var(--color-success)]" />
              </span>
              Available now
            </span>
            <Button variant="cta" size="sm" onClick={() => go("#book")}>
              Book free audit
            </Button>
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 cursor-pointer place-items-center rounded-md text-foreground md:hidden outline-none focus-visible:ring-[3px] focus-visible:ring-accent/40"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-border bg-background px-4 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {LINKS.map((l) => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  className="cursor-pointer rounded-md px-3 py-3 text-left text-base font-medium text-foreground hover:bg-muted outline-none focus-visible:ring-[3px] focus-visible:ring-accent/40"
                >
                  {l.label}
                </button>
              ))}
              <Button variant="cta" className="mt-2 w-full" onClick={() => go("#book")}>
                Book free audit
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

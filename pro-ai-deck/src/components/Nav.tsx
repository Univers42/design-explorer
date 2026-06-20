import { useEffect, useState } from "react"
import { AudioLines, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { label: "How it works", href: "#how" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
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

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 py-3 md:px-6 md:py-4">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 pl-5 transition-all duration-300",
          scrolled
            ? "ambient-card"
            : "border border-transparent bg-white/40 backdrop-blur-sm"
        )}
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 text-lg font-semibold tracking-tightest font-display"
        >
          <span className="listening-pulse grid size-9 place-items-center rounded-full bg-primary text-white">
            <AudioLines className="size-4.5" />
          </span>
          Pro AI Deck
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button
            asChild
            size="lg"
            className="hidden cursor-pointer rounded-full px-5 sm:inline-flex"
          >
            <a href="#start">Try voice mode</a>
          </Button>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 cursor-pointer place-items-center rounded-full text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="ambient-card mx-auto mt-2 max-w-6xl rounded-3xl p-3 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#start"
                onClick={() => setOpen(false)}
                className="mt-1 block rounded-2xl bg-primary px-4 py-3 text-center text-base font-semibold text-primary-foreground"
              >
                Try voice mode
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

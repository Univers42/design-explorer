import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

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
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-16">
        {/* Logo with permanent RGB fringe */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="group flex items-center gap-2"
        >
          <span className="grid size-7 place-items-center border border-primary text-primary aberrate">
            <span className="size-2 bg-primary" />
          </span>
          <span className="rgb-split text-xl font-semibold tracking-tight text-foreground">
            SENTINEL
          </span>
        </a>

        {/* Center links */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
              className="cursor-pointer font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary hover:rgb-split"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Button
            onClick={() => go("#contact")}
            size="lg"
            className="hidden cursor-pointer rounded-md bg-nav-button px-6 font-mono text-xs uppercase tracking-widest text-foreground transition-all hover:bg-primary hover:text-primary-foreground active:scale-[0.97] md:inline-flex"
          >
            Get Quote
          </Button>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 cursor-pointer place-items-center border border-border text-foreground md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-md md:hidden">
          <div className="flex flex-col px-6 py-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="cursor-pointer border-b border-border/60 py-3 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
              >
                {l.label}
              </a>
            ))}
            <Button
              onClick={() => go("#contact")}
              className="mt-4 cursor-pointer rounded-md bg-primary font-mono text-xs uppercase tracking-widest text-primary-foreground"
            >
              Get Quote
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

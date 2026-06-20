import { useEffect, useState } from "react"
import { Menu, X, Aperture } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Journal", href: "#journal" },
  { label: "Topics", href: "#topics" },
  { label: "Process", href: "#process" },
  { label: "Newsletter", href: "#newsletter" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="mx-auto max-w-6xl px-5">
        <nav
          className={cn(
            "flex items-center justify-between rounded-pod px-4 py-2.5 transition-all duration-500",
            scrolled
              ? "cell-surface glow-edge"
              : "border border-transparent bg-transparent"
          )}
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-sap"
          >
            <span className="grid size-9 place-items-center rounded-full bg-chloro/15 text-chloro breathe">
              <Aperture className="size-5" />
            </span>
            <span>
              Behind the<span className="bio-gradient-text"> Lens</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-pod px-4 py-2 text-sm font-medium text-fern transition-colors hover:bg-membrane/60 hover:text-sap"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href="#newsletter" className="hidden md:block">
              <Button size="sm">Subscribe</Button>
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 cursor-pointer place-items-center rounded-full border border-cell-wall/70 text-sap transition-colors hover:bg-membrane/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chloro/60 md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="cell-surface mt-2 rounded-cell p-3 md:hidden">
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-cell px-4 py-3 text-sm font-medium text-fern transition-colors hover:bg-membrane/60 hover:text-sap"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-1 px-1">
                <a href="#newsletter" onClick={() => setOpen(false)}>
                  <Button className="w-full">Subscribe</Button>
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}

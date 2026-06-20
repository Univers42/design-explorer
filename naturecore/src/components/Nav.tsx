import { useEffect, useState } from "react"
import { Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 py-3 md:px-5 md:py-4">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 pl-4 transition-all duration-300",
          scrolled
            ? "border border-border bg-white/85 shadow-sm backdrop-blur-md"
            : "liquid-glass"
        )}
      >
        <a
          href="#top"
          className={cn(
            "flex items-center gap-2 text-lg font-bold tracking-tight-custom transition-colors",
            scrolled ? "text-foreground" : "text-white"
          )}
        >
          <span className="grid size-7 place-items-center rounded-full bg-primary text-white">
            <Leaf className="size-4" />
          </span>
          Naturecore
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                  scrolled
                    ? "text-muted-foreground hover:text-foreground"
                    : "text-white/80 hover:text-white"
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <Button
          asChild
          size="sm"
          className="cursor-pointer rounded-full px-4"
        >
          <a href="#start">Get started</a>
        </Button>
      </nav>
    </header>
  )
}

import { useEffect, useState } from "react"
import { Sparkles, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { label: "Portal", href: "#hero" },
  { label: "Realms", href: "#realms" },
  { label: "Gateway", href: "#gateway" },
  { label: "Passes", href: "#passes" },
  { label: "Questions", href: "#faq" },
]

export default function Nav() {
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
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={cn(
          "iri-edge flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6",
          scrolled ? "glass-strong" : "glass"
        )}
      >
        <button
          onClick={() => go("#hero")}
          className="flex cursor-pointer items-center gap-2 rounded-full px-1 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 anim-bob">
            <Sparkles className="h-4 w-4 text-lilac" />
          </span>
          <span className="font-serif text-xl tracking-wide text-iri">Dreamcore</span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                className="cursor-pointer rounded-full px-4 py-2 text-sm text-foreground/80 transition-colors duration-300 hover:bg-white/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={() => go("#gateway")}
            className="glass-sheen iri-edge hidden cursor-pointer rounded-full px-5 py-2 text-sm font-medium text-foreground transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:inline-flex"
          >
            Enter
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/10 text-foreground transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="absolute inset-x-4 top-[72px] md:hidden">
          <ul className="glass-strong iri-edge flex flex-col gap-1 rounded-3xl p-3">
            {links.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="w-full cursor-pointer rounded-2xl px-4 py-3 text-left text-foreground/85 transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => go("#gateway")}
                className="glass-sheen mt-1 w-full cursor-pointer rounded-2xl bg-white/10 px-4 py-3 text-left font-medium text-foreground hover:bg-white/15"
              >
                Enter the portal
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

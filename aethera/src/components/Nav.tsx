import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useActiveChapter } from "@/lib/useParallax"

const LINKS = [
  { id: "home", label: "Home" },
  { id: "studio", label: "Studio" },
  { id: "about", label: "About" },
  { id: "journal", label: "Journal" },
  { id: "reach", label: "Reach Us" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveChapter(LINKS.map((l) => l.id))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-black/5 bg-[#f6f4ef]/85 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-8">
        <button
          onClick={() => go("home")}
          className="cursor-pointer font-serif text-3xl tracking-display text-[#0b0a08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
        >
          Aethera
          <sup className="ml-0.5 align-super text-xs">®</sup>
        </button>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className={cn(
                  "relative cursor-pointer text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  active === l.id
                    ? "text-[#0b0a08]"
                    : "text-[#6f6f6f] hover:text-[#0b0a08]"
                )}
              >
                {l.label}
                <span
                  className={cn(
                    "absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-300",
                    active === l.id ? "w-full" : "w-0"
                  )}
                />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={() => go("reach")}
            className="hidden cursor-pointer rounded-full bg-[#0b0a08] px-6 py-2.5 text-sm text-white transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:inline-flex"
          >
            Begin Journey
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="cursor-pointer rounded-full p-2 text-[#0b0a08] transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-black/5 bg-[#f6f4ef]/95 backdrop-blur-xl md:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className={cn(
                    "w-full cursor-pointer rounded-lg px-3 py-3 text-left text-base transition-colors hover:bg-black/5",
                    active === l.id ? "text-[#0b0a08]" : "text-[#6f6f6f]"
                  )}
                >
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => go("reach")}
                className="mt-2 w-full cursor-pointer rounded-full bg-[#0b0a08] px-6 py-3 text-center text-sm text-white"
              >
                Begin Journey
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

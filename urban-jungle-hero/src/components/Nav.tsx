import { useEffect, useState } from "react"
import { Leaf, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const LINKS = [
  { label: "Manifesto", href: "#manifesto" },
  { label: "Field Guide", href: "#projects" },
  { label: "Vitals", href: "#vitals" },
  { label: "Plans", href: "#plans" },
  { label: "FAQ", href: "#faq" },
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
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled
          ? "border-b border-hairline bg-black/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a
          href="#top"
          className="flex cursor-pointer items-center gap-2 text-fg"
          aria-label="Urban Jungle home"
        >
          <span className="grid size-8 place-items-center rounded-md bg-neon text-[#00120a]">
            <Leaf className="size-4" />
          </span>
          <span className="text-sm font-extrabold uppercase tracking-[0.2em]">
            Urban<span className="text-neon">Jungle</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="cursor-pointer text-sm font-medium text-fg-dim transition-colors hover:text-neon"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button
            asChild
            className="cursor-pointer rounded-full bg-neon px-5 font-bold text-[#00120a] hover:bg-neon-2"
          >
            <a href="#contact">Start a project</a>
          </Button>
        </div>

        <button
          className="cursor-pointer text-fg md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* mobile drawer */}
      {open && (
        <div className="border-t border-hairline bg-black/95 px-5 py-4 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block cursor-pointer rounded-md px-3 py-3 text-base font-medium text-fg-dim hover:bg-panel hover:text-neon"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Button
                asChild
                className="w-full cursor-pointer rounded-full bg-neon font-bold text-[#00120a] hover:bg-neon-2"
              >
                <a href="#contact" onClick={() => setOpen(false)}>
                  Start a project
                </a>
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

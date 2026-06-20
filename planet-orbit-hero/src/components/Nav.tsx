import { useEffect, useState } from "react"
import { Orbit, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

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
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-6">
      <nav
        className={cn(
          "liquid-glass flex w-full max-w-[920px] items-center justify-between rounded-3xl px-4 py-2.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled && "max-w-[840px] py-2"
        )}
        aria-label="Primary"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="flex items-center gap-2.5"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 shadow-[0_0_18px_-2px_rgba(94,106,210,0.7)]">
            <Orbit className="size-4 text-white" />
          </span>
          <span className="text-lg font-semibold tracking-tight">Planet Orbit</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                className="cursor-pointer rounded-full px-3.5 py-2 text-[0.95rem] text-foreground/75 transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => go("#pricing")}
          >
            Launch mission
          </Button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 cursor-pointer place-items-center rounded-full text-foreground/80 transition-colors hover:bg-white/5 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="liquid-glass absolute inset-x-4 top-[72px] rounded-3xl p-3 md:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="w-full cursor-pointer rounded-2xl px-4 py-3 text-left text-foreground/80 transition-colors hover:bg-white/5"
                >
                  {l.label}
                </button>
              </li>
            ))}
            <li className="px-1 pt-2">
              <Button className="w-full" onClick={() => go("#pricing")}>
                Launch mission
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

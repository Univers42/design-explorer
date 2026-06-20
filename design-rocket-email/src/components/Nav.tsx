import { useEffect, useState } from "react"
import { Menu, X, Stamp } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { PressButton } from "@/components/ui/PressButton"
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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={cn(
          "surface-leather tex-grain mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-3 py-2.5 pr-3 transition-all duration-300 sm:px-4",
          scrolled && "shadow-[0_28px_60px_-22px_rgba(0,0,0,0.85)]"
        )}
      >
        {/* Brass nameplate, riveted */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="relative flex items-center gap-2.5 rounded-xl brass-plate px-3 py-1.5 cursor-pointer"
        >
          <span className="rivet absolute left-1 top-1 h-1.5 w-1.5 rounded-full" />
          <span className="rivet absolute right-1 top-1 h-1.5 w-1.5 rounded-full" />
          <span className="rivet absolute left-1 bottom-1 h-1.5 w-1.5 rounded-full" />
          <span className="rivet absolute right-1 bottom-1 h-1.5 w-1.5 rounded-full" />
          <Stamp className="h-5 w-5" strokeWidth={2.4} />
          <span className="font-display text-lg font-bold leading-none tracking-tight">
            Postmark&nbsp;Forge
          </span>
        </a>

        {/* Desktop links — engraved into the leather */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold tracking-wide text-parchment-200/90 emboss transition-colors hover:text-brass-300"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <PressButton
            onClick={() => go("#cta")}
            className="px-5 py-2.5 text-[15px]"
          >
            Start Forging
          </PressButton>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="surface-wood flex h-10 w-10 items-center justify-center rounded-lg text-parchment-100 cursor-pointer md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="surface-leather tex-grain mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="w-full cursor-pointer rounded-lg px-4 py-3 text-left text-base font-semibold text-parchment-200 emboss hover:bg-black/20"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-2 px-1">
            <PressButton onClick={() => go("#cta")} className="w-full">
              Start Forging
            </PressButton>
          </div>
        </div>
      )}
    </header>
  )
}

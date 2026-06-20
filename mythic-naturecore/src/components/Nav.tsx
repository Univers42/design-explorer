import { useEffect, useState } from "react"
import { Menu, X, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NAV } from "@/data"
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
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2.5" : "py-5"
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-all duration-500",
          scrolled &&
            "glass-cell mx-3 rounded-full px-5 py-2 shadow-[0_18px_60px_-30px_rgba(0,255,224,0.5)] md:mx-auto"
        )}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group flex cursor-pointer items-center gap-2.5"
          aria-label="Mythos home"
        >
          <span className="relative grid size-9 place-items-center">
            <span className="absolute inset-0 animate-morph bg-gradient-to-br from-chloro to-biolum opacity-90 animate-breathe" />
            <Leaf className="relative z-10 size-4.5 text-void" strokeWidth={2.4} />
          </span>
          <span className="font-display text-xl tracking-tight text-spore">
            Mythos
          </span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <button
                onClick={() => go(n.href)}
                className="cursor-pointer rounded-full px-4 py-2 text-sm text-mist transition-colors hover:bg-bark/40 hover:text-spore"
              >
                {n.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button size="sm" onClick={() => go("#membership")}>
            Begin ritual
          </Button>
        </div>

        <button
          className="cursor-pointer rounded-full p-2 text-spore md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="glass-cell mx-3 mt-3 rounded-3xl p-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <button
                  onClick={() => go(n.href)}
                  className="w-full cursor-pointer rounded-2xl px-4 py-3 text-left text-mist transition-colors hover:bg-bark/50 hover:text-spore"
                >
                  {n.label}
                </button>
              </li>
            ))}
            <li className="mt-2">
              <Button className="w-full" onClick={() => go("#membership")}>
                Begin ritual
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

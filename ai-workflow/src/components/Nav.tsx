import { useEffect, useState } from "react"
import { Menu, X, Workflow } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/motion"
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
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2.5" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500",
            scrolled
              ? "glass border border-white/10 shadow-[0_8px_40px_-16px_rgba(0,0,0,0.8)]"
              : "border border-transparent"
          )}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
            className="group flex items-center gap-2.5"
          >
            <span className="grid size-9 place-items-center rounded-xl grad-fill text-[#07060d]">
              <Workflow className="size-5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              Flow<span className="text-gradient-static">motion</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="group relative cursor-pointer rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 grad-fill transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button variant="ghost" size="sm" onClick={() => go("#contact")}>
              Sign in
            </Button>
            <Magnetic strength={0.25}>
              <Button size="sm" onClick={() => go("#contact")}>
                Get started
              </Button>
            </Magnetic>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/10 text-foreground md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={cn(
            "mt-2 overflow-hidden rounded-3xl transition-all duration-400 md:hidden",
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <div className="glass flex flex-col gap-1 rounded-3xl border border-white/10 p-3">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer rounded-2xl px-4 py-3 text-left text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {l.label}
              </button>
            ))}
            <Button className="mt-1 w-full" onClick={() => go("#contact")}>
              Get started
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

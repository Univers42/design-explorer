import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { NAV_LINKS } from "@/data"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b-[3px] border-ink bg-paper transition-shadow",
        scrolled && "[box-shadow:0_6px_0_0_var(--ink)]"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6">
        {/* Logo: chunky owl mark + STYLE GUIDE label */}
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-9 place-items-center border-[3px] border-ink bg-duogreen text-lg [box-shadow:3px_3px_0_0_var(--ink)]">
            <span aria-hidden>🦉</span>
          </span>
          <span className="font-black lowercase tracking-tight text-ink text-xl">
            duolingo
          </span>
          <span className="hidden h-6 w-[3px] bg-ink sm:block" aria-hidden />
          <span className="hidden border-[2px] border-ink bg-myellow px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink sm:block">
            Style Guide
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="border-[2px] border-transparent px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-ink transition-all hover:border-ink hover:bg-myellow hover:[box-shadow:3px_3px_0_0_var(--ink)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild variant="pink" size="sm">
            <a href="#join">Start free</a>
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-11 cursor-pointer place-items-center border-[3px] border-ink bg-white [box-shadow:3px_3px_0_0_var(--ink)] md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t-[3px] border-ink bg-paper px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-[3px] border-ink bg-white px-4 py-3 text-sm font-extrabold uppercase tracking-wider text-ink [box-shadow:4px_4px_0_0_var(--ink)]"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="pink" className="mt-2 w-full" onClick={() => setOpen(false)}>
              <a href="#join">Start free</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

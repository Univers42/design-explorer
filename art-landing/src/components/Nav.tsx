import { useEffect, useState } from "react"
import { Menu, X, Sparkles } from "lucide-react"
import { navLinks } from "@/data"
import { Button } from "@/components/ui/button"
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
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-3 border-b-[3px] border-ink px-4 py-3 transition-colors sm:px-6",
          scrolled ? "bg-chaos-yellow" : "bg-paper"
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="group flex items-center gap-2 font-black text-xl uppercase tracking-tighter"
        >
          <span className="grid size-9 place-items-center border-[3px] border-ink bg-chaos-pink shadow-hard transition-transform group-hover:rotate-[-12deg]">
            <Sparkles className="size-5" />
          </span>
          <span>
            ARTCORE
            <span className="text-chaos-pink">//</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l, i) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className={cn(
                "cursor-pointer border-[3px] border-transparent px-3 py-1.5 font-black text-sm uppercase tracking-tight transition-all hover:border-ink hover:shadow-hard",
                i % 2 ? "hover:bg-chaos-cyan" : "hover:bg-chaos-green"
              )}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="blue"
            className="hidden sm:inline-flex"
            onClick={() => go("#join")}
          >
            drop a pixel
          </Button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid size-11 cursor-pointer place-items-center border-[3px] border-ink bg-chaos-green shadow-hard lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto max-w-7xl border-b-[3px] border-ink bg-paper px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer border-[3px] border-ink bg-chaos-cyan px-4 py-3 text-left font-black uppercase shadow-hard"
              >
                {l.label}
              </button>
            ))}
            <Button variant="blue" className="mt-1 w-full" onClick={() => go("#join")}>
              drop a pixel
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

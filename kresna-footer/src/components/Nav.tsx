import { useEffect, useState } from "react"
import { Menu, X, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 border-[3px] border-ink bg-paper-2 px-4 py-3 transition-shadow sm:px-5",
          scrolled ? "shadow-[6px_6px_0_0_#0e1014]" : "shadow-[4px_4px_0_0_#0e1014]"
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            go("#top")
          }}
          className="flex items-center gap-2.5"
        >
          <span className="grid size-9 place-items-center border-[2.5px] border-ink bg-pop-yellow shadow-[3px_3px_0_0_#0e1014]">
            <span className="text-lg font-700 tracking-tight">K</span>
          </span>
          <span className="text-xl font-700 tracking-tight">Kresna</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer border-[2.5px] border-transparent px-3 py-1.5 text-sm font-600 transition-all hover:border-ink hover:bg-pop-yellow hover:shadow-[3px_3px_0_0_#0e1014]"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden md:block">
          <Button variant="blue" size="sm" onClick={() => go("#contact")}>
            <Zap className="size-4" strokeWidth={3} />
            Get a demo
          </Button>
        </div>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 cursor-pointer place-items-center border-[2.5px] border-ink bg-pop-yellow shadow-[3px_3px_0_0_#0e1014] md:hidden"
        >
          {open ? <X strokeWidth={3} /> : <Menu strokeWidth={3} />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl border-[3px] border-ink bg-paper-2 p-3 shadow-[6px_6px_0_0_#0e1014] md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer border-[2.5px] border-ink bg-white px-4 py-3 text-left text-base font-700 shadow-[3px_3px_0_0_#0e1014] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
              >
                {l.label}
              </button>
            ))}
            <Button variant="blue" className="mt-1 w-full" onClick={() => go("#contact")}>
              <Zap className="size-4" strokeWidth={3} />
              Get a demo
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

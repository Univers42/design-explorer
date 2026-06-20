import { useEffect, useState } from "react"
import { Menu, X, Sparkles } from "lucide-react"
import { NAV } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-3 border-4 border-ink bg-chaos-cream px-3 py-2 transition-shadow sm:px-5 sm:py-3",
          scrolled ? "shadow-brut" : "shadow-[3px_3px_0_0_#0a0a0a]"
        )}
      >
        {/* logo */}
        <button
          onClick={() => go("#top")}
          className="group flex cursor-pointer items-center gap-2"
          aria-label="Prisma home"
        >
          <span className="grid h-9 w-9 place-items-center rotate-[-6deg] border-[3px] border-ink bg-chaos-pink text-chaos-cream shadow-[3px_3px_0_0_#0a0a0a] transition-transform group-hover:rotate-6">
            <Sparkles className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span className="font-anton text-2xl leading-none tracking-tight text-ink">
            PRISMA<span className="text-chaos-pink">***</span>
          </span>
        </button>

        {/* desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item, i) => (
            <li key={item.href}>
              <button
                onClick={() => go(item.href)}
                className={cn(
                  "cursor-pointer rotate-0 border-2 border-transparent px-3 py-1.5 font-grotesk text-sm font-bold uppercase tracking-wide text-ink transition-all hover:-rotate-2 hover:border-ink hover:shadow-[3px_3px_0_0_#0a0a0a]",
                  i % 2 === 0 ? "hover:bg-chaos-lime" : "hover:bg-chaos-cyan"
                )}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={() => go("#inquiries")}
            className="hidden cursor-pointer items-center gap-1.5 rotate-[2deg] border-[3px] border-ink bg-chaos-blue px-4 py-2 font-archivo text-xs uppercase tracking-wide text-chaos-cream shadow-[4px_4px_0_0_#0a0a0a] transition-transform hover:rotate-0 hover:scale-105 active:translate-x-1 active:translate-y-1 active:shadow-none sm:inline-flex"
          >
            JOIN THE LAB
          </button>

          {/* mobile toggle */}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-10 w-10 cursor-pointer place-items-center border-[3px] border-ink bg-chaos-yellow shadow-[3px_3px_0_0_#0a0a0a] lg:hidden"
          >
            {open ? <X className="h-5 w-5" strokeWidth={3} /> : <Menu className="h-5 w-5" strokeWidth={3} />}
          </button>
        </div>
      </nav>

      {/* mobile sheet */}
      {open && (
        <div className="mx-auto mt-2 max-w-6xl border-4 border-ink bg-chaos-cream p-3 shadow-brut lg:hidden">
          <ul className="grid gap-2">
            {NAV.map((item, i) => (
              <li key={item.href}>
                <button
                  onClick={() => go(item.href)}
                  className={cn(
                    "w-full cursor-pointer border-[3px] border-ink px-4 py-3 text-left font-archivo text-base uppercase tracking-wide text-ink shadow-[4px_4px_0_0_#0a0a0a] transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none",
                    ["bg-chaos-lime", "bg-chaos-cyan", "bg-chaos-pink", "bg-chaos-yellow", "bg-chaos-orange"][i % 5]
                  )}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}

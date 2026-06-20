import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

function scrollTo(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleNav = (href: string) => {
    setOpen(false)
    scrollTo(href)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
        <nav
          className={cn(
            "flex items-center justify-between border-[3px] border-bau-ink px-4 py-3 transition-none sm:px-5",
            solid
              ? "bg-bau-paper shadow-[6px_6px_0px_0px_#141414]"
              : "bg-bau-paper/85 backdrop-blur-sm"
          )}
        >
          {/* Logo — geometric mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              handleNav("#top")
            }}
            className="group flex cursor-pointer items-center gap-2.5"
            aria-label="Sync AI home"
          >
            <span className="relative flex size-8 items-center justify-center">
              <span className="absolute inset-0 bg-bau-red" />
              <span className="absolute right-0 top-0 size-4 rounded-full bg-bau-blue" />
              <span className="absolute bottom-0 left-0 size-0 border-b-[16px] border-l-[16px] border-b-bau-yellow border-l-transparent" />
            </span>
            <span className="font-display text-xl font-extrabold uppercase tracking-tight">
              Sync<span className="text-bau-red">.</span>AI
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => handleNav(l.href)}
                className="cursor-pointer border-[2px] border-transparent px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest transition-none hover:border-bau-ink hover:bg-bau-yellow"
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden items-center gap-2 sm:flex">
            <button
              onClick={() => handleNav("#cta")}
              className="cursor-pointer px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest hover:underline"
            >
              Login
            </button>
            <button
              onClick={() => handleNav("#cta")}
              className="bau-btn bg-bau-ink px-4 py-2 text-sm text-bau-paper"
            >
              Get started
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex size-9 cursor-pointer items-center justify-center border-[2px] border-bau-ink bg-bau-yellow sm:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="anim-rise mt-2 border-[3px] border-bau-ink bg-bau-paper p-3 shadow-[6px_6px_0px_0px_#141414] sm:hidden">
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.label}
                  onClick={() => handleNav(l.href)}
                  className="cursor-pointer border-[2px] border-bau-ink px-4 py-3 text-left font-mono text-sm font-bold uppercase tracking-widest hover:bg-bau-yellow"
                >
                  {l.label}
                </button>
              ))}
              <div className="mt-1 grid grid-cols-2 gap-2 border-t-[2px] border-dashed border-bau-ink pt-3">
                <button
                  onClick={() => handleNav("#cta")}
                  className="bau-btn bau-btn-square border-bau-ink bg-bau-paper py-3 text-sm"
                >
                  Login
                </button>
                <button
                  onClick={() => handleNav("#cta")}
                  className="bau-btn bau-btn-square bg-bau-ink py-3 text-sm text-bau-paper"
                >
                  Start free
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

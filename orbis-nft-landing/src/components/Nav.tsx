import { useEffect, useState } from "react"
import { Menu, X, Wallet, Activity } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { label: "Overview", href: "#overview" },
  { label: "Collections", href: "#collections" },
  { label: "Holders", href: "#holders" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "FAQ", href: "#faq" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-3"
      )}
    >
      <div className="mx-auto max-w-[1280px] px-4">
        <nav
          className={cn(
            "flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300",
            scrolled
              ? "border-white/10 bg-[#0b1220]/90 shadow-float backdrop-blur-xl"
              : "border-white/10 bg-[#0b1220]/70 backdrop-blur-md"
          )}
        >
          {/* logo */}
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-white shadow-[0_6px_18px_rgba(30,79,255,0.45)]">
              <Activity className="h-5 w-5" />
            </span>
            <span className="font-display text-[15px] font-700 tracking-tight text-white">
              Orbis<span className="text-brand-soft">.Nft</span>
            </span>
            <span className="ml-1 hidden rounded-md border border-white/15 px-1.5 py-0.5 font-mono text-[10px] font-600 uppercase tracking-wider text-white/60 sm:inline">
              BI
            </span>
          </a>

          {/* desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-lg px-3 py-2 text-[13px] font-600 text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* right cluster */}
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-status-green/40 bg-status-green/10 px-2.5 py-1 font-mono text-[11px] font-600 text-status-green md:inline-flex">
              <span className="status-dot status-dot--pulse text-status-green" style={{ background: "#16a34a" }} />
              LIVE
            </span>
            <a
              href="#mint"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-[13px] font-700 text-white shadow-[0_6px_18px_rgba(30,79,255,0.45)] transition-all hover:bg-brand-ink"
            >
              <Wallet className="h-4 w-4" />
              <span className="hidden sm:inline">Connect &amp; Mint</span>
              <span className="sm:hidden">Mint</span>
            </a>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 text-white lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* mobile menu */}
        {open && (
          <div className="mt-2 rounded-2xl border border-white/10 bg-[#0b1220]/95 p-2 shadow-float backdrop-blur-xl lg:hidden">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-600 text-white/80 transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}

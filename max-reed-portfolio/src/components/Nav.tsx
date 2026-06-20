import { useEffect, useState } from "react"
import { Menu, X, Terminal } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { href: "#work", label: "WORK" },
  { href: "#stack", label: "STACK" },
  { href: "#services", label: "SERVICES" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "CONTACT" },
]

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
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-cyan/20 bg-void/80 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
        <button
          onClick={() => go("#top")}
          className="group flex cursor-pointer items-center gap-2.5"
          aria-label="Max Reed home"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-cyan/50 bg-void chamfer-sm text-cyan box-glow-cyan">
            <Terminal className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <span className="font-display text-sm font-bold tracking-[0.18em] text-ink">
            MAX<span className="text-cyan glow-cyan">_</span>REED
          </span>
        </button>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="link-cyber cursor-pointer font-mono text-[12px] font-medium tracking-[0.16em] text-ink-dim transition-colors hover:text-cyan"
            >
              {l.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => go("#contact")}
          className="hidden cursor-pointer items-center gap-2 border border-cyan/60 bg-cyan/10 px-4 py-2 chamfer-sm font-mono text-[11px] font-bold tracking-[0.18em] text-cyan transition-all hover:bg-cyan hover:text-[#04111a] hover:box-glow-cyan md:inline-flex"
        >
          <span className="h-1.5 w-1.5 animate-blink bg-cyan" />
          LET&apos;S TEAM UP
        </button>

        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex cursor-pointer items-center justify-center border border-line p-2 chamfer-sm text-ink md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-cyan/15 bg-void/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer border-l-2 border-transparent py-2.5 pl-3 text-left font-mono text-sm tracking-[0.14em] text-ink-dim transition-all hover:border-cyan hover:text-cyan"
              >
                &gt; {l.label}
              </button>
            ))}
            <button
              onClick={() => go("#contact")}
              className="mt-2 cursor-pointer border border-cyan/60 bg-cyan/10 py-2.5 chamfer-sm text-center font-mono text-[12px] font-bold tracking-[0.18em] text-cyan"
            >
              LET&apos;S TEAM UP
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

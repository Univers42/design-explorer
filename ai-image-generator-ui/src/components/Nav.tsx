import { useEffect, useState } from "react"
import { Menu, X, Hexagon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "FORGE", href: "#forge" },
  { label: "SYSTEMS", href: "#systems" },
  { label: "GALLERY", href: "#gallery" },
  { label: "PLANS", href: "#plans" },
  { label: "FAQ", href: "#faq" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [clock, setClock] = useState("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const tick = () => {
      const d = new Date()
      const p = (n: number) => String(n).padStart(2, "0")
      setClock(`${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-cyan/20 bg-void/85 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="relative grid h-8 w-8 place-items-center">
            <Hexagon className="h-8 w-8 text-cyan animate-spin-slow [animation-duration:18s]" strokeWidth={1} />
            <span className="absolute h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_#00e5ff]" />
          </span>
          <span className="font-display text-base font-extrabold tracking-[0.2em] text-ink">
            NOVA<span className="text-cyan text-glow">//</span>FORGE
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-cyan"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <span className="font-mono text-xs tabular-nums text-cyan/70">
            <span className="text-faint">SYS·</span>
            {clock}
          </span>
          <Button asChild size="sm">
            <a href="#forge">Launch Console</a>
          </Button>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 cursor-pointer place-items-center border border-cyan/30 text-cyan lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-cyan/20 bg-void/95 px-4 py-4 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-cyan/10 py-3 font-mono text-sm uppercase tracking-[0.18em] text-muted hover:text-cyan"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <Button asChild className="mt-4 w-full">
            <a href="#forge" onClick={() => setOpen(false)}>Launch Console</a>
          </Button>
        </div>
      )}
    </header>
  )
}

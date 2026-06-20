import { useEffect, useState } from "react"
import { Activity, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Console", href: "#console" },
  { label: "System", href: "#system" },
  { label: "Pipeline", href: "#pipeline" },
  { label: "Plans", href: "#plans" },
  { label: "FAQ", href: "#faq" },
]

function Logo() {
  return (
    <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden>
      <path
        fill="currentColor"
        d="M 160 88 L 194 34 L 216 0 L 256 0 L 256 40 L 221.5 93.5 L 200 128 L 256 128 L 256 256 L 96 256 L 96 168 L 64.246 220 L 40 256 L 0 256 L 0 216 L 34 162 L 56 128 L 0 128 L 0 0 L 160 0 Z"
      />
    </svg>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [clock, setClock] = useState("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString("en-GB", { hour12: false }) + " UTC"
      )
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-card/90 backdrop-blur-md transition-shadow",
        scrolled && "shadow-[0_1px_0_0_var(--border),0_8px_24px_-18px_rgba(15,23,34,0.35)]"
      )}
    >
      <div className="mx-auto flex h-12 max-w-[1320px] items-center gap-3 px-3 sm:px-4">
        <a href="#top" className="flex shrink-0 items-center gap-2 text-foreground" aria-label="Prosthetics Hero home">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-foreground">
            <Logo />
          </span>
          <span className="hidden text-[13px] font-semibold tracking-tight sm:block">
            Prosthetics<span className="text-primary">Hero</span>
          </span>
        </a>

        {/* live status chip */}
        <div className="ml-1 hidden items-center gap-1.5 rounded-md border bg-secondary px-2 py-1 md:flex">
          <span className="status-dot animate-pulse-dot" style={{ background: "var(--green)" }} />
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            telemetry live
          </span>
        </div>

        <nav className="ml-auto hidden items-center gap-0.5 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="cursor-pointer rounded-md px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wide text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-2">
          <span className="num hidden text-[11px] tabular-nums text-muted-foreground lg:block">
            {clock}
          </span>
          <a
            href="#fitting"
            className="hidden cursor-pointer items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-[12px] font-semibold text-primary-foreground transition-[filter] hover:brightness-110 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none sm:flex"
          >
            <Activity className="size-3.5" />
            Free fitting
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-8 cursor-pointer place-items-center rounded-md border bg-secondary text-foreground md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t bg-card md:hidden">
          <nav className="mx-auto flex max-w-[1320px] flex-col px-3 py-2">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-md px-2 py-2 font-mono text-[12px] uppercase tracking-wide text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#fitting"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-md bg-primary px-2 py-2 text-center text-[13px] font-semibold text-primary-foreground"
            >
              Try a free fitting
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

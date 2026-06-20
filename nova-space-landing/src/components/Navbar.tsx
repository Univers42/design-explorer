import { useEffect, useState } from "react"
import { Menu, Search, X } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Programs", href: "#chapter-ignition" },
  { label: "Systems", href: "#chapter-ascent" },
  { label: "Discover", href: "#chapter-orbit" },
]

/**
 * Custom NOVA navbar with the spec's signature 1px divider-line treatment,
 * plus a top scroll-progress bar (a Storytelling-Driven device that signals
 * how far through the journey the reader is).
 */
export function Navbar() {
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background/70 backdrop-blur-md">
      {/* scroll progress / story timeline */}
      <div className="h-px w-full bg-nav-border/40">
        <div
          className="h-px bg-foreground transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* desktop */}
      <div className="hidden h-16 items-stretch md:flex">
        {/* left */}
        <div className="flex flex-1 flex-col justify-center">
          <div className="flex items-center">
            {LINKS.map((l, i) => (
              <div key={l.label} className="flex items-stretch">
                {i > 0 && (
                  <div className="mb-3 ml-3 mt-3 w-px self-stretch div-line" />
                )}
                <a
                  href={l.href}
                  className="cursor-pointer px-3 font-body text-sm tracking-wide text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </a>
              </div>
            ))}
          </div>
          <div className="mt-1 h-px px-4">
            <div className="h-px w-full div-line" />
          </div>
        </div>

        {/* center logo */}
        <div className="flex flex-1 flex-col items-center justify-center">
          <a
            href="#top"
            className="cursor-pointer font-display text-2xl font-bold tracking-[0.35em] text-foreground"
          >
            NOVA
          </a>
          <div className="mt-1 flex w-full gap-4 px-6">
            <div className="h-px flex-1 div-line" />
            <div className="h-px flex-1 div-line" />
          </div>
        </div>

        {/* right */}
        <div className="flex flex-1 flex-col justify-center">
          <div className="flex items-center justify-end">
            <a
              href="#chapter-cta"
              className="cursor-pointer px-3 font-body text-sm tracking-wide text-muted-foreground transition-colors hover:text-foreground"
            >
              Search
            </a>
            <div className="mb-3 mr-3 mt-3 w-px self-stretch div-line" />
            <button
              type="button"
              aria-label="Search the archive"
              className="cursor-pointer px-2 text-foreground transition-opacity hover:opacity-70"
            >
              <Search className="h-4 w-4" />
            </button>
            <div className="mb-3 mr-3 mt-3 w-px self-stretch div-line" />
            <a
              href="#chapter-cta"
              aria-label="Open menu"
              className="cursor-pointer px-2 pr-4 text-foreground transition-opacity hover:opacity-70"
            >
              <Menu className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-1 h-px px-4">
            <div className="h-px w-full div-line" />
          </div>
        </div>
      </div>

      {/* mobile */}
      <div className="flex h-16 items-center justify-between border-b border-nav-border px-5 md:hidden">
        <a
          href="#top"
          className="cursor-pointer font-display text-xl font-bold tracking-[0.3em]"
        >
          NOVA
        </a>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="cursor-pointer p-1 text-foreground"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* mobile drawer */}
      <div
        className={cn(
          "overflow-hidden border-b border-nav-border bg-background/95 transition-[max-height] duration-300 md:hidden",
          open ? "max-h-72" : "max-h-0"
        )}
      >
        <nav className="flex flex-col px-5 py-2">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="cursor-pointer border-b border-nav-border/50 py-4 font-body text-sm uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#chapter-cta"
            onClick={() => setOpen(false)}
            className="cursor-pointer py-4 font-body text-sm uppercase tracking-[0.2em] text-foreground"
          >
            Begin the Journey
          </a>
        </nav>
      </div>
    </header>
  )
}

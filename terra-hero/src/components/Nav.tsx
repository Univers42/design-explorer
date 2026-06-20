import * as React from "react"
import { Menu, X, ChevronDown, TerminalSquare } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "product", href: "#features" },
  { label: "solutions", href: "#showcase" },
  { label: "resources", href: "#showcase", caret: true },
  { label: "examples", href: "#showcase" },
  { label: "pricing", href: "#pricing" },
]

export function Nav() {
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-green-dim bg-background/90 backdrop-blur"
          : "border-b border-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#top" className="group flex cursor-pointer items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center border border-green text-green glow">
            <TerminalSquare className="size-4" />
          </span>
          <span className="font-bold tracking-tight text-green">
            terra<span className="text-amber glow-amber">_</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="flex cursor-pointer items-center gap-1 px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-green focus-visible:outline focus-visible:outline-1 focus-visible:outline-green"
              >
                <span className="text-green-dim">--</span>
                {l.label}
                {l.caret && <ChevronDown className="size-3" />}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href="#contact"
            className="cursor-pointer border border-green-dim px-4 py-2 text-sm text-green transition-all hover:border-green hover:bg-green/10 focus-visible:outline focus-visible:outline-1 focus-visible:outline-green"
          >
            login
          </a>
          <a
            href="#contact"
            className="cursor-pointer border border-green bg-green px-4 py-2 text-sm font-bold text-primary-foreground transition-all hover:bg-amber hover:border-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
          >
            [ sign_up ]
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex cursor-pointer items-center justify-center border border-green-dim p-2 text-green lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-green"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-green-dim bg-background px-4 py-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block cursor-pointer px-2 py-2 text-sm text-muted-foreground hover:text-green"
                >
                  <span className="text-green-dim">$ cd </span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-2">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="cursor-pointer border border-green-dim px-4 py-2 text-center text-sm text-green hover:bg-green/10"
            >
              login
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="cursor-pointer border border-green bg-green px-4 py-2 text-center text-sm font-bold text-primary-foreground"
            >
              [ sign_up ]
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

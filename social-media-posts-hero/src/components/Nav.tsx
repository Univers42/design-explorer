import { useEffect, useState } from "react"
import { Menu, X, Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { href: "#showcase", label: "Showcase" },
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={cn(
          "wobble ink-border-3 mx-auto flex max-w-6xl items-center justify-between gap-4 bg-paper/95 px-4 py-2.5 backdrop-blur transition-shadow sm:px-6",
          scrolled ? "ink-shadow" : "ink-shadow-sm"
        )}
      >
        <a href="#top" className="group flex items-center gap-2">
          <span className="grid size-10 place-items-center rounded-[14px_10px_14px_8px] ink-border bg-primary text-primary-foreground rot-l">
            <Pencil className="size-5" strokeWidth={2.5} />
          </span>
          <span className="font-hand text-2xl font-bold tracking-tight text-ink">
            Scribble<span className="text-primary">post</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-[12px] px-3 py-1.5 font-body text-lg text-ink-soft transition-colors hover:bg-secondary hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button asChild size="sm">
            <a href="#start">Start free</a>
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="press wobble ink-border grid size-11 cursor-pointer place-items-center bg-card text-ink md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="wobble ink-border-3 ink-shadow mx-auto mt-2 max-w-6xl bg-paper p-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-[12px] px-3 py-2.5 font-body text-xl text-ink hover:bg-secondary"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <Button asChild className="w-full">
                <a href="#start" onClick={() => setOpen(false)}>
                  Start free
                </a>
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

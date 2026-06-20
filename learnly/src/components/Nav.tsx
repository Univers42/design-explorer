import { useEffect, useState } from "react"
import { BookOpen, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BRAND } from "@/data"
import { cn } from "@/lib/utils"

const links = [
  { label: "The Story", href: "#story" },
  { label: "Chapters", href: "#chapters" },
  { label: "Readers", href: "#readers" },
  { label: "Plans", href: "#plans" },
  { label: "Questions", href: "#faq" },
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
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-paper-edge bg-paper/85 backdrop-blur-md shadow-[0_8px_30px_-18px_rgba(42,33,24,0.35)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="group flex cursor-pointer items-center gap-2.5"
          aria-label={`${BRAND.name} home`}
        >
          <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_6px_18px_-6px_rgba(194,85,43,0.7)] transition-transform group-hover:-rotate-6">
            <BookOpen className="size-4.5" />
          </span>
          <span className="font-display text-xl font-600 tracking-tight">
            {BRAND.name}
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="cursor-pointer rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button
            onClick={() => go("#start")}
            className="cursor-pointer rounded-full bg-primary px-5 text-primary-foreground shadow-[0_10px_24px_-10px_rgba(194,85,43,0.85)] hover:bg-ember-deep"
          >
            Begin your story
          </Button>
        </div>

        <button
          className="grid size-10 cursor-pointer place-items-center rounded-full border border-paper-edge bg-paper/70 text-foreground md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-paper-edge bg-paper/95 px-5 pb-5 pt-2 backdrop-blur-md md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.href)
                  }}
                  className="block cursor-pointer rounded-xl px-3 py-3 text-base font-medium text-foreground hover:bg-secondary"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            onClick={() => go("#start")}
            className="mt-2 w-full cursor-pointer rounded-full bg-primary text-primary-foreground hover:bg-ember-deep"
          >
            Begin your story
          </Button>
        </div>
      )}
    </header>
  )
}

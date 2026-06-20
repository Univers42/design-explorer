import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { navLinks } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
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
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        scrolled
          ? "border-line-soft bg-paper/90 backdrop-blur-md"
          : "border-transparent bg-paper/0"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:px-10">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group flex cursor-pointer items-center gap-2.5"
          aria-label="GRID — back to top"
        >
          <span className="grid h-7 w-7 place-items-center bg-ink text-paper transition-colors group-hover:bg-accent">
            <span className="h-3 w-3 border border-paper" />
          </span>
          <span className="text-lg font-bold tracking-[-0.04em]">GRID</span>
        </button>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                className="cursor-pointer text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <button
            onClick={() => go("#calculator")}
            className="h-10 cursor-pointer bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
            Get estimate
          </button>
        </div>

        <button
          className="cursor-pointer md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-line-soft bg-paper md:hidden">
          <ul className="mx-auto max-w-[1400px] divide-y divide-line-soft px-5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="block w-full cursor-pointer py-4 text-left text-base font-medium"
                >
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => go("#calculator")}
                className="my-4 h-12 w-full cursor-pointer bg-ink text-paper"
              >
                Get estimate
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

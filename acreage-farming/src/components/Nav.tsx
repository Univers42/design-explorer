import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { navLinks } from "@/data"
import { LeafMark } from "./Leaf"
import { cn } from "@/lib/utils"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-[1.75rem] px-4 py-3 transition-all duration-500 sm:px-6",
          scrolled
            ? "border border-border bg-paper/85 shadow-[0_8px_32px_rgba(58,46,34,0.1)] backdrop-blur-md"
            : "border border-transparent bg-transparent"
        )}
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-serif text-lg font-semibold tracking-tight text-forest"
        >
          <span className="grid size-9 place-items-center rounded-[0.9rem] bg-forest text-cream shadow-[0_6px_18px_-6px_rgba(30,86,49,0.6)] transition-transform duration-500 group-hover:-rotate-6">
            <LeafMark className="size-5" fill="#f4f1e8" />
          </span>
          Acreage
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="cursor-pointer rounded-full px-3.5 py-2 text-sm font-medium text-soil/80 transition-colors hover:bg-moss/12 hover:text-forest"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex cursor-pointer items-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream shadow-[0_10px_24px_-10px_rgba(30,86,49,0.8)] transition-all hover:bg-leaf hover:shadow-[0_14px_30px_-10px_rgba(30,86,49,0.9)] active:scale-95"
          >
            Walk your fields
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 cursor-pointer place-items-center rounded-full border border-border bg-paper/80 text-forest transition-colors hover:bg-moss/12 md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-[1.5rem] border border-border bg-paper/95 p-3 shadow-soft backdrop-blur-md md:hidden">
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block cursor-pointer rounded-2xl px-4 py-3 text-sm font-medium text-soil transition-colors hover:bg-moss/12 hover:text-forest"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-1">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block cursor-pointer rounded-2xl bg-forest px-4 py-3 text-center text-sm font-semibold text-cream"
              >
                Walk your fields
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

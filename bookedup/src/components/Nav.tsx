import { useEffect, useState } from "react"
import { CalendarCheck, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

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
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={cn(
          "mx-auto flex max-w-[1180px] items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6",
          scrolled ? "soft-raised" : "bg-transparent",
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="flex items-center gap-2.5"
        >
          <span className="accent-raised flex h-9 w-9 items-center justify-center rounded-xl">
            <CalendarCheck className="h-5 w-5 text-white" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-[#202020]">
            BookedUp
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-[#5b6473] transition-colors duration-200 hover:text-[#202020]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault()
              go("#pricing")
            }}
            className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-[#5b6473] transition-colors duration-200 hover:text-[#202020]"
          >
            Sign in
          </a>
          <a
            href="#start"
            onClick={(e) => {
              e.preventDefault()
              go("#start")
            }}
            className="accent-raised cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
          >
            Start free
          </a>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="soft-raised-sm flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[#202020] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="soft-raised mx-auto mt-2 max-w-[1180px] rounded-2xl p-3 md:hidden">
          <ul className="flex flex-col">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.href)
                  }}
                  className="block cursor-pointer rounded-xl px-4 py-3 text-sm font-medium text-[#5b6473] transition-colors hover:bg-white/50 hover:text-[#202020]"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-1">
              <a
                href="#start"
                onClick={(e) => {
                  e.preventDefault()
                  go("#start")
                }}
                className="accent-raised block cursor-pointer rounded-xl px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Start free
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

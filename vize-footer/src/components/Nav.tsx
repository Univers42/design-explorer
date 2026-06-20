import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { Button } from "@/components/ui/button"
import { LogoIcon } from "@/components/LogoIcon"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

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
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-3xl px-4 py-3 transition-all duration-300 sm:px-6",
          scrolled ? "neu" : "bg-transparent"
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="flex cursor-pointer items-center gap-2.5"
        >
          <LogoIcon />
          <span className="text-[22px] font-extrabold tracking-tight text-ink">
            vize
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer rounded-xl px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-accent"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="soft" size="sm" onClick={() => go("#pricing")}>
            Sign in
          </Button>
          <Button size="sm" onClick={() => go("#pricing")}>
            Get Vize
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="neu-coin flex size-11 cursor-pointer items-center justify-center rounded-2xl text-ink md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="neu mx-auto mt-3 max-w-6xl rounded-3xl p-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer rounded-xl px-4 py-3 text-left text-[15px] font-medium text-ink-soft transition-colors hover:text-accent"
              >
                {l.label}
              </button>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-3">
              <Button variant="soft" size="sm" onClick={() => go("#pricing")}>
                Sign in
              </Button>
              <Button size="sm" onClick={() => go("#pricing")}>
                Get Vize
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

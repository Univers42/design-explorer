import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* 5px gradient top bar (spec) */}
      <div
        className="h-[5px] w-full"
        style={{
          background:
            "linear-gradient(90deg, #ccccff 0%, #e7d04c 50%, #31fb78 100%)",
        }}
      />

      <nav
        className={cn(
          "border-b transition-colors duration-300",
          scrolled
            ? "border-ink bg-paper/90 backdrop-blur-md"
            : "border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
          {/* Logo left */}
          <a
            href="#top"
            className="flex items-center gap-2 text-ink"
            aria-label="ClearInvoice home"
          >
            <span className="grid h-7 w-7 place-items-center bg-ink">
              <span className="block h-2.5 w-2.5 bg-vermillion" />
            </span>
            <span
              className="text-[1.15rem] font-extrabold tracking-mega"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Clear<span className="text-vermillion">Invoice</span>
            </span>
          </a>

          {/* Links centered */}
          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="overline text-ink/70 transition-colors hover:text-vermillion"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Auth right */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#signin"
              className="overline px-2 py-2 text-ink transition-colors hover:text-vermillion"
            >
              Sign in
            </a>
            <a
              href="#pricing"
              className="overline cursor-pointer bg-ink px-5 py-3 text-paper transition-transform hover:-translate-y-0.5 hover:bg-vermillion"
            >
              Sign up
            </a>
          </div>

          {/* Hamburger */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 cursor-pointer place-items-center border border-ink text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-vermillion md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Mobile full-width dropdown */}
        {open && (
          <div className="border-t border-ink bg-paper md:hidden">
            <ul className="flex flex-col">
              {NAV_LINKS.map((l) => (
                <li key={l.href} className="border-b border-border-soft">
                  <a
                    href={l.href}
                    onClick={close}
                    className="block px-6 py-5 text-2xl font-extrabold tracking-mega text-ink"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex gap-3 p-6">
              <a
                href="#signin"
                onClick={close}
                className="overline flex-1 border border-ink py-4 text-center text-ink"
              >
                Sign in
              </a>
              <a
                href="#pricing"
                onClick={close}
                className="overline flex-1 bg-ink py-4 text-center text-paper"
              >
                Sign up
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

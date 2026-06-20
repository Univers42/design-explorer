import { useEffect, useState } from "react"
import { ChevronDown, ChevronRight, Menu, ShoppingCart, X } from "lucide-react"
import { Logo } from "./Logo"
import { navLinks } from "@/data"
import { cn } from "@/lib/utils"

/* Floating pill nav (spec): white rounded-full pill, logo + links + cart +
   orange CTA, hamburger on mobile. Sticky so it stays available site-wide. */
export function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onResize = () => window.innerWidth >= 768 && setOpen(false)
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4 sm:px-4 sm:pt-6">
      <nav className="relative w-full max-w-[760px] rounded-full border border-neutral-200 bg-white py-2 pl-2 pr-2 shadow-sm">
        <div className="flex items-center gap-2">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              go("#home")
            }}
            className="flex shrink-0 cursor-pointer items-center gap-2 rounded-full pl-1 pr-2"
            aria-label="Convix home"
          >
            <Logo className="h-7 w-7 sm:h-8 sm:w-8" />
            <span className="text-[15px] font-semibold tracking-tight">
              Convix
            </span>
          </a>

          {/* desktop links */}
          <div className="ml-3 hidden items-center gap-6 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 text-[14px] font-medium text-neutral-700 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4d23]/40 focus-visible:ring-offset-2 rounded-sm",
                  l.accent && "text-[#ef4d23] hover:text-[#ef4d23]"
                )}
              >
                {l.dot && (
                  <span className="h-1.5 w-1.5 rounded-full bg-neutral-950" />
                )}
                {l.label}
                {l.accent && <ChevronDown className="h-3.5 w-3.5" />}
              </a>
            ))}
          </div>

          {/* right cluster */}
          <div className="ml-auto flex items-center gap-2">
            <button
              className="hidden cursor-pointer rounded-full p-2 text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4d23]/40 md:inline-flex"
              aria-label="Cart"
            >
              <ShoppingCart className="h-4 w-4" />
            </button>

            <a
              href="#early-access"
              onClick={(e) => {
                e.preventDefault()
                go("#early-access")
              }}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#ef4d23] py-1.5 pl-4 pr-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[#d8421b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4d23]/40 focus-visible:ring-offset-2"
            >
              <span className="hidden sm:inline">Get early access</span>
              <span className="sm:hidden">Early access</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:translate-x-0.5">
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </a>

            <button
              onClick={() => setOpen((o) => !o)}
              className="inline-flex cursor-pointer rounded-full p-2 text-neutral-800 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4d23]/40 md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* mobile dropdown */}
        {open && (
          <div className="absolute left-2 right-2 top-full z-20 mt-2 rounded-2xl border border-neutral-200 bg-white p-3 shadow-lg md:hidden">
            <div className="flex flex-col">
              {navLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.href)
                  }}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-[15px] font-medium text-neutral-800 transition-colors hover:bg-neutral-100",
                    l.accent && "text-[#ef4d23]"
                  )}
                >
                  {l.dot && (
                    <span className="h-1.5 w-1.5 rounded-full bg-neutral-950" />
                  )}
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </div>
  )
}

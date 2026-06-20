import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { LogoMark } from "@/components/LogoMark"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "products", href: "#products" },
  { label: "offerings", href: "#offerings" },
  { label: "mission", href: "#mission" },
  { label: "contact", href: "#contact" },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header className="absolute top-0 right-0 left-0 z-30 px-3 pt-4 sm:px-6 sm:pt-6 md:px-10">
      <nav className="flex items-center justify-between">
        {/* Left pill: brand */}
        <a
          href="#top"
          className="flex cursor-pointer items-center gap-2 rounded-full bg-neutral-900/90 py-2.5 pr-4 pl-3 backdrop-blur transition-colors hover:bg-neutral-800/90 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none sm:py-3 sm:pr-6 sm:pl-4"
        >
          <LogoMark className="h-4 w-4 text-white sm:h-5 sm:w-5" />
          <span className="text-xs font-medium tracking-tight text-white sm:text-sm">
            guardnet
          </span>
        </a>

        {/* Center pill: nav links (desktop) */}
        <div className="hidden rounded-full bg-neutral-900/90 px-3 py-2 backdrop-blur md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="cursor-pointer rounded-full px-5 py-2 text-sm text-neutral-300 transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right: CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="cursor-pointer rounded-full bg-white px-4 py-2.5 text-xs font-medium text-black transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none sm:px-6 sm:py-3 sm:text-sm"
          >
            start today
          </a>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-neutral-900/90 text-white backdrop-blur transition-colors hover:bg-neutral-800/90 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none md:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        className={cn(
          "fixed inset-0 z-40 transition md:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!open}
      >
        <div
          className={cn(
            "absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity",
            open ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "absolute top-0 right-0 h-full w-[78%] max-w-xs border-l border-white/10 bg-neutral-950 p-6 transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <LogoMark className="h-5 w-5 text-white" />
              <span className="text-sm font-medium">guardnet</span>
            </div>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="grid size-10 cursor-pointer place-items-center rounded-full bg-white/5 text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="mt-10 flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-xl px-4 py-3 text-lg text-neutral-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-8 block cursor-pointer rounded-full bg-white px-6 py-3 text-center text-sm font-medium text-black transition-colors hover:bg-neutral-200"
          >
            start today
          </a>
        </div>
      </div>
    </header>
  )
}

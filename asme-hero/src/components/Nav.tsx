import { useEffect, useState } from "react"
import { Globe, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav className="fixed inset-x-0 top-0 z-30 px-4 py-5 sm:px-6 sm:py-6">
      <div
        className={cn(
          "liquid-glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-3 transition-colors sm:px-6",
          scrolled && "bg-white/[0.03]"
        )}
      >
        <div className="flex items-center gap-8">
          <a
            href="#top"
            className="flex cursor-pointer items-center gap-2 text-white"
          >
            <Globe size={24} className="text-aurora-cyan" />
            <span className="text-lg font-semibold tracking-tight">Asme</span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="cursor-pointer text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#subscribe"
            className="hidden cursor-pointer text-sm font-medium text-white transition-opacity hover:opacity-80 sm:inline"
          >
            Sign Up
          </a>
          <a
            href="#subscribe"
            className="liquid-glass cursor-pointer rounded-full px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-white/[0.06]"
          >
            Login
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="cursor-pointer rounded-full p-1.5 text-white md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="liquid-glass mx-auto mt-3 max-w-5xl rounded-3xl p-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-2xl px-4 py-3 text-sm font-medium text-white/85 transition-colors hover:bg-white/[0.06]"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

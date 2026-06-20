import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

function Brand() {
  return (
    <a href="#top" className="flex select-none items-center" aria-label="Script home">
      <span className="text-[21px] font-extrabold tracking-tight text-[var(--color-ink)]">
        Script
      </span>
      {/* 3-bar mark, staggered + rotated (from spec) */}
      <span className="ml-1.5 flex translate-y-[1px] rotate-[-15deg] flex-col gap-[2.5px]">
        <span className="h-[1.5px] w-3.5 rounded-full bg-[var(--color-ink)]" />
        <span className="h-[1.5px] w-2.5 translate-x-[2px] rounded-full bg-[color:var(--color-primary)]" />
        <span className="h-[1.5px] w-3 translate-x-[4px] rounded-full bg-[var(--color-ink-soft)]" />
      </span>
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className={cn(
          "mx-auto flex w-full max-w-6xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-5",
          scrolled
            ? "border-[var(--color-line)] bg-white/80 shadow-[var(--bento-shadow)] backdrop-blur-xl"
            : "border-transparent bg-white/30 backdrop-blur-md"
        )}
      >
        <Brand />

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="cursor-pointer rounded-xl px-3.5 py-2 text-[13px] font-medium text-[var(--color-ink-soft)] transition-colors hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-ink)]"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#cta"
            className="hidden cursor-pointer rounded-xl border border-[var(--color-line)] bg-white px-4 py-2 text-[13px] font-semibold text-[var(--color-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--bento-shadow)] sm:inline-block"
          >
            Sign in
          </a>
          <a
            href="#cta"
            className="cursor-pointer rounded-xl bg-[color:var(--color-primary)] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(79,70,229,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#443dd4]"
          >
            Start free
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid size-9 cursor-pointer place-items-center rounded-xl border border-[var(--color-line)] bg-white text-[var(--color-ink)] md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[var(--color-line)] bg-white/95 p-2 shadow-[var(--bento-shadow-lg)] backdrop-blur-xl md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block cursor-pointer rounded-xl px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-primary-soft)]"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

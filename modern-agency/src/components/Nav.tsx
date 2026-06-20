import { useEffect, useState } from "react"
import { Clock, Menu, X, ArrowUpRight } from "lucide-react"
import { navLinks } from "@/data"
import { cn } from "@/lib/utils"

/** Vertical text-roll button used across the nav + hero (Aurora UI motion). */
function RollButton({
  children,
  className,
  arrowClass,
  onClick,
}: {
  children: string
  className?: string
  arrowClass?: string
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group inline-flex cursor-pointer items-center gap-2 rounded-full font-medium",
        className
      )}
    >
      <span className="relative block h-[20px] overflow-hidden">
        <span className="flex flex-col transition-transform duration-500 [transition-timing-function:cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-1/2">
          <span className="block h-[20px] leading-[20px]">{children}</span>
          <span className="block h-[20px] leading-[20px]">{children}</span>
        </span>
      </span>
      <span
        className={cn(
          "grid place-items-center rounded-full transition-transform duration-500 [transition-timing-function:cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45",
          arrowClass
        )}
      >
        <ArrowUpRight className="size-3.5" />
      </span>
    </button>
  )
}

function useLondonTime() {
  const [time, setTime] = useState("")
  useEffect(() => {
    const tick = () => {
      const t = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Europe/London",
        hour12: false,
      }).format(new Date())
      setTime(t)
    }
    tick()
    const id = setInterval(tick, 1000 * 15)
    return () => clearInterval(id)
  }, [])
  return time
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const time = useLondonTime()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto max-w-[1440px] p-2 sm:p-3">
        <nav
          className={cn(
            "ring-aurora flex items-center justify-between rounded-full p-[5px] pl-2 transition-all duration-500",
            scrolled ? "glass" : "glass-soft"
          )}
        >
          {/* left */}
          <div className="flex items-center gap-6">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
              className="flex items-center gap-2.5"
            >
              <span className="aurora-cta grid size-9 place-items-center rounded-full text-[11px] font-bold tracking-tight text-white sm:size-10">
                AX
              </span>
              <span className="hidden text-sm font-semibold tracking-tight text-ink sm:block">
                Axion Studio
              </span>
            </a>
            <ul className="hidden items-center gap-6 md:flex">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault()
                      go(l.href)
                    }}
                    className="text-sm text-ink-dim transition-colors duration-300 hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* right */}
          <div className="flex items-center gap-3">
            <span className="hidden text-[13px] text-ink-faint lg:inline">
              Taking on projects for Q1 2026
            </span>
            <span className="hidden items-center gap-1.5 text-[13px] text-ink-dim md:inline-flex">
              <Clock className="size-3.5" />
              {time} in London
            </span>
            <RollButton
              onClick={() => go("#connect")}
              className="hidden bg-night-800/80 px-4 py-2 pr-[6px] text-[13px] text-ink ring-1 ring-white/10 md:inline-flex"
              arrowClass="aurora-cta size-6 text-white"
            >
              Book a strategy call
            </RollButton>

            {/* mobile toggle */}
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="aurora-cta grid size-10 cursor-pointer place-items-center rounded-full text-white md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* mobile sheet */}
      <div
        className={cn(
          "fixed inset-0 z-50 md:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500",
            open ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "glass absolute inset-x-3 bottom-3 rounded-2xl p-5 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.32,0.72,0,1)]",
            open ? "translate-y-0" : "translate-y-[120%]"
          )}
        >
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-[13px] text-ink-dim">
            <Clock className="size-3.5" /> {time} in London
          </div>
          <ul className="space-y-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.href)
                  }}
                  className="block py-1.5 text-[28px] font-medium leading-8 tracking-tight text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={() => go("#connect")}
            className="aurora-cta mt-5 flex w-full cursor-pointer items-center justify-between rounded-full px-5 py-3 text-sm font-medium text-white"
          >
            Start a project
            <ArrowUpRight className="size-4" />
          </button>
        </div>
      </div>
    </header>
  )
}

export { RollButton }

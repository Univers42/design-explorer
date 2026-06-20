import { useEffect, useRef } from "react"
import gsap from "gsap"
import { navItems, type View } from "@/data"
import { cn } from "@/lib/utils"

type Props = {
  open: boolean
  current: View
  onNavigate: (view: View) => void
}

/** Custom GSAP staggered fullscreen menu with a reversible open/close timeline. */
export function Menu({ open, current, onNavigate }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<(HTMLButtonElement | null)[]>([])
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power4.out" },
      })
      tl.fromTo(
        root,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.45, ease: "power2.out" }
      )
      tl.fromTo(
        ".menu-rule",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8 },
        0.05
      )
      tl.fromTo(
        linksRef.current.filter(Boolean),
        { yPercent: 120, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.07 },
        0.12
      )
      tl.fromTo(
        ".menu-meta",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
        0.4
      )
      tlRef.current = tl
    }, root)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const tl = tlRef.current
    const root = rootRef.current
    if (!tl || !root) return
    if (open) {
      root.style.pointerEvents = "auto"
      tl.play()
    } else {
      tl.eventCallback("onReverseComplete", () => {
        if (rootRef.current) rootRef.current.style.pointerEvents = "none"
      })
      tl.reverse()
    }
  }, [open])

  // Esc to close
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onNavigate(current)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, current, onNavigate])

  return (
    <div
      ref={rootRef}
      className="glass invisible fixed inset-0 z-[60] flex flex-col justify-center px-5 md:px-10"
      style={{ pointerEvents: "none" }}
      aria-hidden={!open}
    >
      <div className="menu-rule mx-auto mb-10 h-px w-full max-w-6xl origin-left bg-border md:mb-14" />

      <nav className="mx-auto w-full max-w-6xl" aria-label="Primary">
        <ul className="flex flex-col gap-1 md:gap-3">
          {navItems.map((item, i) => (
            <li key={item.view} className="overflow-hidden">
              <button
                ref={(el) => {
                  linksRef.current[i] = el
                }}
                type="button"
                onClick={() => onNavigate(item.view)}
                className={cn(
                  "group flex w-full cursor-pointer items-baseline gap-5 py-1 text-left leading-[0.95] tracking-tight transition-colors",
                  "text-[44px] md:text-[88px]",
                  current === item.view
                    ? "text-foreground"
                    : "text-foreground/55 hover:text-foreground"
                )}
              >
                <span className="font-geist text-xs tracking-[0.3em] text-muted-foreground md:text-sm">
                  0{i + 1}
                </span>
                <span className="relative">
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 h-px bg-gold transition-all duration-500",
                      current === item.view
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    )}
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto mt-12 flex w-full max-w-6xl flex-col justify-between gap-6 border-t border-border pt-8 text-xs tracking-[0.2em] text-muted-foreground md:mt-16 md:flex-row">
        <p className="menu-meta font-geist normal-case">
          MARIS Yacht Club · Port Hercule, Monaco
        </p>
        <p className="menu-meta font-geist normal-case">
          concierge@maris.club · +377 00 00 00
        </p>
        <p className="menu-meta">Master the elements</p>
      </div>
    </div>
  )
}

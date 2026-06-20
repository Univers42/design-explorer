import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export type Chapter = {
  id: string
  no: string
  label: string
  accent: string // tailwind text/bg color class root, e.g. "story-ignition"
}

/**
 * Fixed chapter progress rail — a hallmark of Storytelling-Driven layouts.
 * Tracks which narrative chapter is in view and lets the reader jump
 * between them. The active dot lights up in that chapter's accent color,
 * reinforcing the "progressive reveal / building intensity" color strategy.
 */
export function ChapterRail({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(chapters[0]?.id)

  useEffect(() => {
    const sections = chapters
      .map((c) => document.getElementById(c.id))
      .filter(Boolean) as HTMLElement[]

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { threshold: 0.5, rootMargin: "-20% 0px -40% 0px" }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [chapters])

  return (
    <nav
      aria-label="Chapter progress"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-5 lg:flex"
    >
      {chapters.map((c) => {
        const isActive = c.id === active
        return (
          <a
            key={c.id}
            href={`#${c.id}`}
            aria-current={isActive ? "true" : undefined}
            className="group flex cursor-pointer items-center justify-end gap-3"
          >
            <span
              className={cn(
                "font-body text-[10px] uppercase tracking-[0.25em] transition-all duration-300",
                isActive
                  ? "text-foreground opacity-100"
                  : "translate-x-1 text-muted-foreground opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              )}
            >
              {c.no} · {c.label}
            </span>
            <span
              className={cn(
                "relative block h-2.5 w-2.5 border transition-all duration-300",
                isActive
                  ? "scale-110 border-transparent"
                  : "border-nav-border bg-transparent group-hover:border-foreground"
              )}
              style={
                isActive
                  ? { background: `hsl(var(--${c.accent}))` }
                  : undefined
              }
            >
              {isActive && (
                <span
                  className="absolute -inset-1 -z-10 animate-ping opacity-60"
                  style={{ background: `hsl(var(--${c.accent}) / 0.5)` }}
                />
              )}
            </span>
          </a>
        )
      })}
    </nav>
  )
}

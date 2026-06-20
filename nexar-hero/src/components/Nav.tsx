import { useState } from "react"
import { Bell, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { NAV_LINKS } from "@/data"

function NexarMark() {
  return (
    <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/90 shadow-inner">
      <span className="grid grid-cols-2 gap-[3px]">
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className="block h-[5px] w-[5px] rounded-[2px]"
            style={{
              background:
                i === 0
                  ? "#7c7cff"
                  : i === 1
                    ? "#36e0d2"
                    : i === 2
                      ? "#ff7ac2"
                      : "#c08bff",
            }}
          />
        ))}
      </span>
    </span>
  )
}

export function Nav({ mode, setMode }: { mode: "Solo" | "Crew"; setMode: (m: "Solo" | "Crew") => void }) {
  const [open, setOpen] = useState(false)

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="glass-pill mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full px-3 py-2 sm:px-5 sm:py-2.5">
        <button
          onClick={() => go("#top")}
          className="flex cursor-pointer items-center gap-2.5"
          aria-label="Nexar home"
        >
          <NexarMark />
          <span className="font-serif-display text-2xl leading-none text-white sm:text-3xl">
            nexar
          </span>
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                className="cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium text-white/75 transition-colors hover:bg-white/15 hover:text-white"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden items-center rounded-full bg-white/12 p-0.5 sm:flex">
            {(["Solo", "Crew"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={cn(
                  "cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition-all",
                  mode === m
                    ? "bg-white text-[#0b1020] shadow"
                    : "text-white/70 hover:text-white"
                )}
              >
                {m}
              </button>
            ))}
          </div>

          <button
            aria-label="Notifications"
            className="relative grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-[#0b1020] text-white transition-transform hover:scale-105"
          >
            <Bell className="h-4 w-4" fill="currentColor" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#36e0d2] animate-pulse-dot" />
          </button>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/12 text-white lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass-strong animate-fade-up mx-auto mt-2 max-w-6xl rounded-3xl p-3 lg:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="w-full cursor-pointer rounded-2xl px-4 py-3 text-left text-base font-medium text-white/85 transition-colors hover:bg-white/12"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center gap-1 rounded-full bg-white/10 p-1 sm:hidden">
            {(["Solo", "Crew"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={cn(
                  "flex-1 cursor-pointer rounded-full py-2 text-sm font-semibold transition-all",
                  mode === m ? "bg-white text-[#0b1020]" : "text-white/70"
                )}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

import { Orbit } from "lucide-react"

const LINKS = [
  { label: "Industries", to: 0 },
  { label: "Projects", to: 1 },
  { label: "Insights", to: 2 },
]

export function Nav({ onGo }: { onGo: (i: number) => void }) {
  return (
    <header className="fixed inset-x-0 top-0 z-20 flex items-start justify-between px-6 pt-8 sm:px-10">
      {/* Left: logo + stacked wordmark */}
      <button
        type="button"
        onClick={() => onGo(0)}
        data-magnetic
        data-cursor="HOME"
        className="group flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Orbit Engineers — go to start"
      >
        <span className="grid size-8 place-items-center rounded-md border border-white/30 bg-white/5 transition-colors group-hover:border-primary">
          <Orbit className="size-5 text-primary" strokeWidth={1.6} />
        </span>
        <span className="text-left text-xl font-bold leading-none tracking-tight">
          WE ARE
          <br />
          ORBIT
          <br />
          ENGINEERS
        </span>
      </button>

      {/* Center: section links */}
      <nav className="hidden items-center gap-9 pt-1 md:flex" aria-label="Sections">
        {LINKS.map((l) => (
          <button
            key={l.label}
            type="button"
            onClick={() => onGo(l.to)}
            data-cursor="OPEN"
            className="text-sm font-medium uppercase tracking-widest-2 text-white/80 outline-none transition-colors hover:text-primary focus-visible:text-primary"
          >
            {l.label}
          </button>
        ))}
      </nav>

      {/* Right: coordinates */}
      <div className="select-none text-right font-mono text-xs uppercase tracking-widest-2 text-white/70">
        51.50732 N
        <br />
        -0.12765 W
      </div>
    </header>
  )
}

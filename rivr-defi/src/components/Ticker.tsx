import { TICKER } from "@/data"

export function Ticker() {
  const items = [...TICKER, ...TICKER]
  return (
    <div className="relative w-full overflow-hidden border-y border-border-neon bg-void-2 py-2.5">
      <div className="ticker-track flex w-max items-center gap-8 whitespace-nowrap">
        {items.map((t, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim"
          >
            <span className="text-neon-cyan">//</span>
            <span className={t.includes("▲") ? "text-neon-lime" : "text-ink"}>
              {t}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

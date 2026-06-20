import { TICKER } from "@/data"

export default function Ticker() {
  const items = [...TICKER, ...TICKER]
  return (
    <div className="overflow-hidden border-b border-ink bg-ink text-paper">
      <div className="flex w-max animate-ticker">
        {items.map((t, i) => (
          <span
            key={i}
            className="mono-label flex items-center gap-4 whitespace-nowrap px-6 py-3"
          >
            <span className="text-signal">●</span>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

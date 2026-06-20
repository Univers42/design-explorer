import { TICKER } from "@/data"

export function Ticker() {
  const items = [...TICKER, ...TICKER]
  return (
    <div className="relative overflow-hidden border-y border-oled-line bg-black py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-black to-transparent" />
      <div className="marquee flex w-max items-center gap-10">
        {items.map((t, i) => (
          <span
            key={i}
            className="mono flex shrink-0 items-center gap-3 text-sm uppercase tracking-[0.16em] text-ink-mute"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-neon-green pulse" />
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

const ITEMS = [
  "INSERT COIN",
  "★ PIXEL PERFECT",
  "8-BIT FOREVER",
  "★ NO ANTI-ALIASING",
  "PRESS START",
  "★ HIGH SCORE",
  "16 COLORS, INFINITE FUN",
  "★ GAME ON",
]

export function Marquee() {
  const loop = [...ITEMS, ...ITEMS]
  return (
    <div className="border-y-4 border-ink bg-magenta py-3 overflow-hidden">
      <div className="flex w-max animate-[marquee_22s_linear_infinite] whitespace-nowrap">
        {loop.map((item, i) => (
          <span
            key={i}
            className="mx-6 font-pixel text-[11px] uppercase text-ink"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

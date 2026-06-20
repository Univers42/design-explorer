import { ticker } from "@/data"

/* Flat color-blocked marquee: solid ink band, no shadow, hard rules. */
export function Ticker() {
  const items = [...ticker, ...ticker]
  return (
    <div className="rule-b rule-t overflow-hidden bg-ink py-3 text-paper">
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {items.map((t, i) => {
          const up = t.includes("+") && !t.includes("0.0")
          const down = t.includes("-")
          return (
            <span
              key={i}
              className="flex items-center gap-2 font-display text-sm font-bold tracking-tight"
            >
              <span
                className="inline-block size-2 rounded-[2px]"
                style={{
                  background: down
                    ? "var(--color-coral)"
                    : up
                    ? "var(--color-emerald)"
                    : "var(--color-amber)",
                }}
              />
              {t}
            </span>
          )
        })}
      </div>
    </div>
  )
}

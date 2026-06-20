const ITEMS = [
  "STARLINK-44291 // ASCENDING NODE 14:22Z",
  "DEEP-SPACE RELAY CEL-4 // SIGNAL ACQUIRED",
  "CONJUNCTION RISK 0.02% // TRACK 7781 × 9904",
  "SOLAR FLUX 142 SFU // KP INDEX 3",
  "VOYAGER ECHO // 162.4 AU AND CLIMBING",
  "GROUND STATION KOUROU // SLEW COMPLETE",
]

export function Ticker() {
  const line = [...ITEMS, ...ITEMS]
  return (
    <div className="relative overflow-hidden border-y border-line bg-deep/80 py-3">
      <div className="flex w-max anim-ticker gap-10 whitespace-nowrap">
        {line.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-mono text-[11px] tracking-[0.18em] text-ink-dim uppercase"
          >
            <span className="size-1.5 rounded-full bg-hud shadow-[0_0_6px_#00f0ff]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

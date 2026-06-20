const ITEMS = [
  "NEURO-CORE 9X",
  "COLD-FUSION CELL",
  "QUANTUM AEGIS",
  "ORBIT MESH",
  "12.8 THz",
  "ZERO CORDS",
  "SYNTHWAVE GRADE",
  "400 HR UPTIME",
]

export function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="relative overflow-hidden border-y border-neon-pink/30 bg-deep/60 py-4">
      <div className="marquee flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-mono text-sm uppercase tracking-[0.3em] text-ink-dim">
              {t}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-neon-cyan shadow-[0_0_8px_rgba(21,240,255,0.8)]" />
          </span>
        ))}
      </div>
    </div>
  )
}

const items = [
  "AUTOMATE",
  "ANALYZE",
  "ACCELERATE",
  "NO-CODE FLOWS",
  "AI AGENTS",
  "24/7 OPS",
  "ZERO BUSYWORK",
  "SHIP FASTER",
]

export function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y-[3px] border-ink bg-blue py-3">
      <div className="flex w-max animate-scroll items-center gap-6">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-6 font-mono text-sm font-bold uppercase tracking-widest text-background">
            {t}
            <span className="inline-block h-3 w-3 rotate-45 bg-yellow" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  )
}

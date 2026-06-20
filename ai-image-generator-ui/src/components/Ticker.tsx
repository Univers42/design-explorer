const ITEMS = [
  "FORGE-XL v3 ONLINE",
  "1,284,907 FRAMES SYNTHESIZED TODAY",
  "GPU LANE · PRIORITY",
  "C2PA PROVENANCE ACTIVE",
  "AVG LATENCY 2.4s",
  "07 REGIONS · 99.98% UPTIME",
  "DPM++ 2M SAMPLER",
  "LATENT BUFFER NOMINAL",
]

export function Ticker() {
  const loop = [...ITEMS, ...ITEMS]
  return (
    <div className="relative overflow-hidden border-y border-cyan/20 bg-void/60 py-2.5">
      <div className="flex w-max animate-ticker gap-8 whitespace-nowrap">
        {loop.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-cyan/70"
          >
            <span className="inline-block h-1 w-1 bg-alert shadow-[0_0_6px_#ff2d5e]" />
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

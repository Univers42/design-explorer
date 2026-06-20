const items = [
  "VELOCITY CAPITAL",
  "DEEP COMPUTE",
  "FRONTIER ENERGY",
  "PROGRAMMABLE BIO",
  "ORBITAL SYSTEMS",
  "AUTONOMOUS AGENTS",
  "ZERO-TO-LAUNCH",
]

export default function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y border-[rgba(255,46,166,0.25)] bg-[#07051a] py-3">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-display text-sm font-bold uppercase tracking-[0.28em] text-pink">
              {t}
            </span>
            <span className="text-cyan">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

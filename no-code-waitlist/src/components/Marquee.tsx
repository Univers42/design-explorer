import { marquee } from "@/data"

export function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="relative overflow-hidden border-y border-white/15 bg-gradient-to-r from-[#ff2e9a]/25 via-[#9400d3]/25 to-[#00b3ff]/25 py-3">
      <div className="marquee">
        {items.map((m, i) => (
          <span
            key={i}
            className="mx-6 text-sm font-bold tracking-[0.18em] text-white/90"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {m}
          </span>
        ))}
      </div>
    </div>
  )
}

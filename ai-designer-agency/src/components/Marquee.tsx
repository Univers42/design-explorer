import { MARQUEE } from "@/data"

export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="overflow-hidden py-4">
      <div className="marquee-track">
        {items.map((m, i) => (
          <span key={i} className="mono-label flex items-center">
            <span className="px-6">{m}</span>
            <span aria-hidden className="font-display text-xl leading-none">
              ✕
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

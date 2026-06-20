import { MARQUEE } from "@/data"

export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="overflow-hidden border-y-2 border-marker bg-marker py-3 text-paper">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6 font-hand text-xl font-bold uppercase tracking-tight md:text-2xl">
              {t}
            </span>
            <span className="text-kraft">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

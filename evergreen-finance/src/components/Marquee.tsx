import { MARQUEE } from "@/data"

export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="relative border-y-[3px] border-marker bg-ink py-3 overflow-hidden">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className="mx-6 flex items-center gap-6">
            <span className="font-mono-raw text-sm font-bold uppercase tracking-[0.15em] text-paper">
              {t}
            </span>
            <span className="font-display text-lg text-highlight">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

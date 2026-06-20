import { MARQUEE_ITEMS } from "@/data"

export function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div className="overflow-hidden border-y-4 border-ink bg-coin py-3">
      <div className="anim-marquee flex w-max items-center gap-8">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-8 font-pixel text-[11px] text-ink">
            {t}
            <span className="text-arcade-red">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

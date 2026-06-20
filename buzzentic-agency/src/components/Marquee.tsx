import { MARQUEE } from "@/data"

/* Flat marquee: solid yellow band, ink text, hard top/bottom borders, no shadow. */
export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-buzz">
      <div className="flex w-max animate-marquee items-center py-3.5">
        {items.map((t, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6 text-sm font-extrabold uppercase tracking-[0.18em] text-ink">
              {t}
            </span>
            <span aria-hidden="true" className="size-2 rotate-45 bg-ink" />
          </span>
        ))}
      </div>
    </div>
  )
}

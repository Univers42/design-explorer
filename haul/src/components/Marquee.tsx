import { MARQUEE } from "@/data"

export function Marquee() {
  const row = [...MARQUEE, ...MARQUEE]
  return (
    <div className="overflow-hidden border-y-[5px] border-ink bg-acid py-3">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0">
            {row.map((t, i) => (
              <span
                key={`${dup}-${i}`}
                className="flex items-center font-display text-2xl uppercase sm:text-3xl"
              >
                <span className="px-6">{t}</span>
                <span className="px-2 text-red">/////</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

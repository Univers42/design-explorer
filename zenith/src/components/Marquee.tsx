import { MARQUEE } from "@/data"

export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="inverted overflow-hidden border-y-4 border-black py-5">
      <div className="flex w-max animate-[marquee_32s_linear_infinite] whitespace-nowrap">
        {items.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className="font-display text-3xl font-black tracking-tight md:text-4xl">
              {w}
            </span>
            <span className="mx-8 text-2xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

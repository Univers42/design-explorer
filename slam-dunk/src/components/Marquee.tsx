import { MARQUEE_WORDS } from "@/data"

export default function Marquee() {
  const row = [...MARQUEE_WORDS, ...MARQUEE_WORDS]
  return (
    <div className="overflow-hidden border-b-[3px] border-ink bg-ink py-3 text-paper">
      <div className="flex w-max animate-marquee items-center gap-6">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-6 font-display text-xl uppercase tracking-widest sm:text-2xl">
            {w}
            <span className="text-pink">●</span>
          </span>
        ))}
      </div>
    </div>
  )
}

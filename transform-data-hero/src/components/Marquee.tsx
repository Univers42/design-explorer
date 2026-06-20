import { MARQUEE } from "@/data"

const COLORS = ["var(--color-neon)", "var(--color-pink)", "var(--color-cyan)", "var(--color-sun)", "var(--color-grape)"]

export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="overflow-hidden border-y-[3px] border-ink bg-ink py-3">
      <div className="marquee-track flex w-max items-center gap-3 whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-3">
            <span
              className="font-display rounded-lg border-[3px] border-ink px-4 py-1.5 text-lg font-bold tracking-tight text-ink"
              style={{ background: COLORS[i % COLORS.length] }}
            >
              {t}
            </span>
            <span className="text-2xl text-white">✶</span>
          </span>
        ))}
      </div>
    </div>
  )
}

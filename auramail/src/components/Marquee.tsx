import { MARQUEE_WORDS } from "@/data"

/* Infinite hard-clip marquee — caution-tape brutalist band. No fade edges. */
export function Marquee({ reverse = false }: { reverse?: boolean }) {
  const items = [...MARQUEE_WORDS, ...MARQUEE_WORDS]
  return (
    <div className="relative overflow-hidden border-y-[3px] border-black bg-black py-3">
      <div className={reverse ? "marquee-track-rev" : "marquee-track"}>
        {items.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-5 whitespace-nowrap px-5 font-display text-2xl font-bold uppercase tracking-brutal text-[var(--accent-yellow)]"
          >
            {w}
            <span aria-hidden className="text-[var(--accent-red)]">
              ✱
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

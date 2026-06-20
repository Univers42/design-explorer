import { MARQUEE_WORDS } from "@/data"

/**
 * Brutalist infinite marquee — hard clip, linear loop, no fade edges.
 * Content is duplicated so a -50% translate loops seamlessly.
 */
export function Marquee() {
  const row = [...MARQUEE_WORDS, ...MARQUEE_WORDS]
  return (
    <div className="overflow-hidden border-y-[3px] border-ink bg-ink py-4">
      <div className="flex w-max animate-marquee items-center">
        {row.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6 font-sans text-3xl font-bold uppercase tracking-tight text-paper md:text-5xl">
              {w}
            </span>
            <span className="text-3xl text-yellow md:text-5xl">/</span>
          </span>
        ))}
      </div>
    </div>
  )
}

import { MARQUEE_WORDS } from "@/data"

// Kinetic typography band — Anton caps scrolling on a strict baseline.
export function Marquee() {
  const row = [...MARQUEE_WORDS, ...MARQUEE_WORDS]
  return (
    <div className="overflow-hidden border-b border-line bg-ink py-4">
      <div className="flex w-max animate-marquee items-center will-change-transform">
        {row.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className="swiss-display px-7 text-3xl text-paper sm:text-4xl">
              {w}
            </span>
            <span className="size-2 shrink-0 bg-accent" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  )
}

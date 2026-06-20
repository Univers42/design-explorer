const WORDS = [
  "AGE OF DINOSAURS",
  "DEEP TIME IN NEON",
  "FOSSILS · DECODED",
  "MARINE GIANTS",
  "ICE-AGE AURORA",
  "TRANSMISSION LIVE",
]

export function Marquee() {
  const row = [...WORDS, ...WORDS]
  return (
    <div
      aria-hidden
      className="relative flex overflow-hidden border-y border-[rgba(255,46,151,0.35)] bg-[rgba(12,7,38,0.7)] py-4"
    >
      <div className="marquee-track flex shrink-0 items-center gap-8 whitespace-nowrap pr-8">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-lg font-bold uppercase tracking-[0.2em] text-chrome md:text-2xl">
              {w}
            </span>
            <span className="text-[#ff2e97]">◆</span>
          </span>
        ))}
      </div>
      <div className="marquee-track flex shrink-0 items-center gap-8 whitespace-nowrap pr-8" aria-hidden>
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-lg font-bold uppercase tracking-[0.2em] text-chrome md:text-2xl">
              {w}
            </span>
            <span className="text-[#ff2e97]">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

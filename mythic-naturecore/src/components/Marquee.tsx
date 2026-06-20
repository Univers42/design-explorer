const WORDS = [
  "Wild-grown",
  "Bioluminescent",
  "Carbon-negative",
  "Living formulas",
  "Regenerative",
  "Cellular",
  "Adaptive",
  "Mythic",
]

export function Marquee() {
  const row = [...WORDS, ...WORDS]
  return (
    <section
      aria-hidden="true"
      className="relative overflow-hidden border-y border-biolum/15 bg-void-2/40 py-6"
    >
      <div className="flex w-max animate-[marqueeX_28s_linear_infinite] gap-10 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-display text-2xl italic text-mist/70">
              {w}
            </span>
            <span className="size-2 rounded-full bg-gradient-to-r from-chloro to-biolum" />
          </span>
        ))}
      </div>
      <style>{`@keyframes marqueeX { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </section>
  )
}

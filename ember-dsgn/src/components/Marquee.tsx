const WORDS = [
  "Brand Identity",
  "Motion Design",
  "Art Direction",
  "Web Experience",
  "Visual Systems",
  "Editorial",
]

export function Marquee() {
  const row = [...WORDS, ...WORDS]
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-black py-5">
      <div className="em-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="text-lg font-extrabold uppercase tracking-tight text-white/80 md:text-2xl">
              {w}
            </span>
            <span className="size-1.5 rounded-full bg-ember" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  )
}

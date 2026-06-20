const words = [
  "curiosity",
  "the spark",
  "one more page",
  "craft",
  "momentum",
  "the summit",
  "your story",
  "begin again",
]

export function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="overflow-hidden border-y border-paper-edge bg-twilight py-3.5 text-paper">
      <div className="marquee flex w-max items-center gap-8 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-lg italic text-paper/80">
              {w}
            </span>
            <span className="size-1.5 rounded-full bg-ember" />
          </span>
        ))}
      </div>
    </div>
  )
}

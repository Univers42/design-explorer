const WORDS = [
  "Brand Worlds",
  "Motion",
  "Web Craft",
  "Art Direction",
  "Spatial Design",
  "Sound",
  "Editorial",
  "Story Systems",
]

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#0a0807] py-6">
      <div className="flex w-max animate-scroll items-center gap-12">
        {[...WORDS, ...WORDS].map((w, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="font-serif text-2xl text-[#f6f4ef]/80 sm:text-3xl">
              {w}
            </span>
            <span className="text-accent">✦</span>
          </div>
        ))}
      </div>
    </div>
  )
}

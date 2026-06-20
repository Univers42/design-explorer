const WORDS = [
  "Branding",
  "Digital Products",
  "Motion & Film",
  "Venture Craft",
  "Scroll Stories",
  "Strategy",
]

export function Marquee() {
  const row = [...WORDS, ...WORDS]
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-accent py-5">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap will-change-transform">
        {row.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-8 text-lg font-extrabold uppercase tracking-widest text-white md:text-2xl"
          >
            {w}
            <span className="text-white/50">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

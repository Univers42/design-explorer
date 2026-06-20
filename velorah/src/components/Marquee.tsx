const words = [
  "Brand",
  "Product",
  "Motion",
  "Systems",
  "Direction",
  "Web",
  "Launch",
  "Focus",
]

export function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="relative z-10 border-y border-border bg-muted/30 py-6 backdrop-blur-sm">
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex shrink-0 animate-[ribbon-flow_0s] gap-12 pr-12 [animation:marquee_28s_linear_infinite]">
          {row.map((w, i) => (
            <span
              key={i}
              className="font-display text-3xl text-muted-foreground/70 sm:text-4xl"
            >
              {w}
              <span className="aurora-text"> ✶ </span>
            </span>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 gap-12 pr-12 [animation:marquee_28s_linear_infinite]"
        >
          {row.map((w, i) => (
            <span
              key={i}
              className="font-display text-3xl text-muted-foreground/70 sm:text-4xl"
            >
              {w}
              <span className="aurora-text"> ✶ </span>
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-100%)}}`}</style>
    </div>
  )
}

import { cn } from "@/lib/utils"

export function Marquee({
  items,
  reverse = false,
  className,
  sep = "✦",
}: {
  items: string[]
  reverse?: boolean
  className?: string
  sep?: string
}) {
  const row = [...items, ...items]
  return (
    <div className={cn("pause-hover overflow-hidden", className)}>
      <div className={reverse ? "marquee-track-rev" : "marquee-track"}>
        {row.map((word, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6 font-black uppercase">{word}</span>
            <span aria-hidden className="px-1 text-chaos-pink">
              {sep}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

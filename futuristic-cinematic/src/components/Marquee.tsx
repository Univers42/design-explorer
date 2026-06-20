import { cn } from "@/lib/utils"

export function Marquee({
  items,
  reverse = false,
  className,
}: {
  items: string[]
  reverse?: boolean
  className?: string
}) {
  // duplicate the row so the -50% translate loops seamlessly
  const row = [...items, ...items]
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div className={cn("marquee", reverse && "marquee-rev")}>
        {row.map((it, i) => (
          <span key={i} className="flex items-center">
            <span className="font-display text-2xl font-bold tracking-tight uppercase md:text-4xl">
              {it}
            </span>
            <span
              aria-hidden
              className="mx-6 text-2xl text-cyan md:mx-10 md:text-4xl"
            >
              /
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

import { cn } from "@/lib/utils"

/** Infinite hard-clip marquee row (kinetic running text). */
export function Marquee({
  items,
  reverse = false,
  className,
  itemClassName,
}: {
  items: string[]
  reverse?: boolean
  className?: string
  itemClassName?: string
}) {
  const row = (
    <div className={cn("marquee-track", reverse ? "animate-marquee-rev" : "animate-marquee")}>
      {[...items, ...items].map((t, i) => (
        <span key={i} className={cn("mx-6 inline-flex items-center gap-6", itemClassName)}>
          {t}
          <span aria-hidden className="text-accent">/</span>
        </span>
      ))}
    </div>
  )
  return (
    <div className={cn("overflow-hidden whitespace-nowrap", className)} aria-hidden="true">
      <div className="flex">
        {row}
        {row}
      </div>
    </div>
  )
}

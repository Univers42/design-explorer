import { cn } from "@/lib/utils"

/**
 * Infinite marquee — a core Gen Z chaos device. Duplicates children so the
 * -50% translate loops seamlessly. `reverse` flips direction.
 */
export function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = true,
}: {
  children: React.ReactNode
  className?: string
  reverse?: boolean
  pauseOnHover?: boolean
}) {
  return (
    <div
      className={cn(
        "group relative flex w-full overflow-hidden whitespace-nowrap",
        className
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center",
          reverse ? "animate-marquee-rev" : "animate-marquee",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
      >
        {children}
        {children}
      </div>
    </div>
  )
}

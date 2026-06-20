import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

/* Flat section header: a solid kicker chip, bold Barlow title with a serif accent. */
export function SectionHead({
  kicker,
  title,
  sub,
  light = false,
  className,
}: {
  kicker: string
  title: string
  sub?: string
  light?: boolean
  className?: string
}) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <span
        className={cn(
          "inline-block rounded-[2px] border-2 border-ink px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]",
          light ? "bg-buzz text-ink" : "bg-buzz text-ink"
        )}
      >
        {kicker}
      </span>
      <h2
        className={cn(
          "mt-4 text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl md:text-5xl",
          light ? "text-paper" : "text-ink"
        )}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            light ? "text-paper/75" : "text-ink/70"
          )}
        >
          {sub}
        </p>
      )}
    </Reveal>
  )
}

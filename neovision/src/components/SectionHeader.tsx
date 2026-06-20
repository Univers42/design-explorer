import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"

type Props = {
  eyebrow: string
  title: React.ReactNode
  body?: string
  align?: "left" | "center"
  className?: string
}

export function SectionHeader({ eyebrow, title, body, align = "center", className }: Props) {
  return (
    <FadeUp
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-gold">
        <span className="size-1.5 rounded-full bg-gold" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-light leading-tight tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>
      {body && (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
          {body}
        </p>
      )}
    </FadeUp>
  )
}

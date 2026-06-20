import { cn } from "@/lib/utils"

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  className,
}: {
  eyebrow: string
  title: string
  intro?: string
  align?: "center" | "left"
  className?: string
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-serif text-3xl font-normal leading-tight text-bark tracking-tight-custom md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-base text-muted-foreground md:text-lg">
          {intro}
        </p>
      )}
    </div>
  )
}

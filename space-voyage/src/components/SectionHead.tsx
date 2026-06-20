import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

export function SectionHead({
  eyebrow,
  title,
  blurb,
  align = "center",
}: {
  eyebrow: string
  title: React.ReactNode
  blurb?: string
  align?: "center" | "left"
}) {
  return (
    <Reveal>
      <div
        className={cn(
          "max-w-2xl",
          align === "center" ? "mx-auto text-center" : "text-left"
        )}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-clay shadow-soft">
          <span className="size-1.5 rounded-full bg-olive" />
          {eyebrow}
        </span>
        <h2 className="mt-5 font-serif text-3xl leading-tight tracking-tight text-bark sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {blurb && (
          <p className="mt-4 text-base leading-relaxed text-bark-soft sm:text-lg">
            {blurb}
          </p>
        )}
      </div>
    </Reveal>
  )
}

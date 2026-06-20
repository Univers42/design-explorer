import { cn } from "@/lib/utils"

type Props = {
  kicker: string
  title: string
  blurb?: string
  align?: "left" | "center"
}

export function SectionHead({ kicker, title, blurb, align = "center" }: Props) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left"
      )}
    >
      <span className="inline-block border-4 border-ink bg-magenta px-3 py-1.5 font-pixel text-[9px] uppercase text-ink pixel-shadow-sm">
        {kicker}
      </span>
      <h2 className="mt-5 font-pixel text-xl uppercase leading-snug text-paper text-pixel-shadow md:text-2xl">
        {title}
      </h2>
      {blurb && (
        <p
          className={cn(
            "mt-4 font-terminal text-xl text-mist md:text-2xl",
            align === "center" && "mx-auto"
          )}
        >
          {blurb}
        </p>
      )}
    </div>
  )
}

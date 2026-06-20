import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Reveal } from "./Reveal"

export function SectionHead({
  index,
  kicker,
  children,
  inverted = false,
}: {
  index: string
  kicker: string
  children: ReactNode
  inverted?: boolean
}) {
  return (
    <Reveal>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex items-start gap-4">
          <span
            className={cn(
              "mono-label translate-y-1",
              inverted ? "text-white/50" : "text-neutral-400"
            )}
          >
            ({index})
          </span>
          <h2 className="font-display text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">
            {children}
          </h2>
        </div>
        <span
          className={cn(
            "mono-label whitespace-nowrap",
            inverted ? "text-white/60" : "text-neutral-500"
          )}
        >
          {kicker}
        </span>
      </div>
    </Reveal>
  )
}

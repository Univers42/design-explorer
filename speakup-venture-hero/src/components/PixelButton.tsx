import * as React from "react"
import { cn } from "@/lib/utils"

type Tone = "red" | "coin" | "blue" | "slime" | "magenta" | "ghost"

const tones: Record<Tone, string> = {
  red: "bg-arcade-red text-paper",
  coin: "bg-coin text-ink",
  blue: "bg-arcade-blue text-paper",
  slime: "bg-slime text-ink",
  magenta: "bg-magenta text-ink",
  ghost: "bg-night text-paper",
}

type PixelButtonProps = React.ComponentProps<"button"> & {
  tone?: Tone
  asChildHref?: string
}

/**
 * The arcade button. Hard pixel border + offset shadow that "presses"
 * into the page on :active like a physical cabinet button.
 */
export const PixelButton = React.forwardRef<HTMLButtonElement, PixelButtonProps>(
  ({ className, tone = "red", children, asChildHref, ...props }, ref) => {
    const base = cn(
      "pixel-press pixel-shadow inline-flex cursor-pointer select-none items-center justify-center gap-2",
      "border-4 border-ink px-6 py-3 font-pixel text-[11px] uppercase leading-none tracking-tight",
      "active:pixel-shadow",
      tones[tone],
      className
    )

    if (asChildHref) {
      return (
        <a href={asChildHref} className={base}>
          {children}
        </a>
      )
    }

    return (
      <button ref={ref} type="button" className={base} {...props}>
        {children}
      </button>
    )
  }
)
PixelButton.displayName = "PixelButton"

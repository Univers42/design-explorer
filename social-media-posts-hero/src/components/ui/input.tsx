import * as React from "react"

import { cn } from "@/lib/utils"

/* Sketch Hand-Drawn input: ink border, wobbly corners, paper fill, hand font. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "wobble ink-border h-12 w-full min-w-0 bg-card px-4 py-1 font-body text-lg text-ink outline-none transition-[box-shadow]",
        "placeholder:text-muted-foreground selection:bg-secondary selection:text-ink",
        "focus-visible:ink-shadow-sm",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/30",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }

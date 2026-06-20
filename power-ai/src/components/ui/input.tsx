import * as React from "react"

import { cn } from "@/lib/utils"

/*
 * Conversion-Optimized input: 48px tall (--input-height), generous 3px focus
 * ring on the brand color, animated focus border. aria-invalid drives the
 * inline error state.
 */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-lg border border-input bg-card px-4 text-base text-foreground transition-[color,box-shadow,border-color] outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:opacity-50",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/35",
        "aria-[invalid=true]:border-destructive aria-[invalid=true]:ring-destructive/25",
        className
      )}
      {...props}
    />
  )
}

export { Input }

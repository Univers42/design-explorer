import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "focus-glow h-11 w-full min-w-0 rounded-md border border-white/15 bg-white/8 px-4 py-2 text-sm text-foreground backdrop-blur-md transition-all",
        "placeholder:text-muted-foreground/80",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }

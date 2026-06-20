import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 border border-nav-border bg-transparent px-3 py-1 text-base text-foreground transition-[color,box-shadow] outline-none selection:bg-foreground selection:text-background placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-foreground focus-visible:ring-2 focus-visible:ring-foreground/40",
        "aria-invalid:border-story-ignition aria-invalid:ring-story-ignition/30",
        className
      )}
      {...props}
    />
  )
}

export { Input }

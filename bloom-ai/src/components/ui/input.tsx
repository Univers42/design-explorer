import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "clay-well h-12 w-full min-w-0 px-4 py-1 text-base text-[color:var(--color-ink)] outline-none transition-shadow",
        "placeholder:text-[color:var(--color-ink-mute)]",
        "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-grape)]",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:outline-2 aria-invalid:outline-[color:var(--color-bubble)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }

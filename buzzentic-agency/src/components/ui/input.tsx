import * as React from "react"

import { cn } from "@/lib/utils"

/* Flat input: hard 2px ink border, no shadow, square corners, solid bg. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-[2px] border-2 border-ink bg-paper px-4 py-1 text-[15px] flat-t outline-none placeholder:text-ink/40 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-3 focus-visible:outline-ink focus-visible:outline-offset-2 aria-invalid:border-flame aria-invalid:text-flame",
        className
      )}
      {...props}
    />
  )
}

export { Input }

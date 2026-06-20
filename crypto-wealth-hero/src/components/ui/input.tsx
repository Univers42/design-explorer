import * as React from "react"

import { cn } from "@/lib/utils"

/* Flat input: solid paper fill, hard 2px ink border, no shadow. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 rounded-[4px] border-2 border-ink bg-paper px-3.5 py-1 text-base font-medium flat-transition outline-none",
        "placeholder:text-ink/45 selection:bg-amber selection:text-ink",
        "focus:border-blue focus:bg-white",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-[invalid=true]:border-coral",
        className
      )}
      {...props}
    />
  )
}

export { Input }

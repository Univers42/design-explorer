import * as React from "react"

import { cn } from "@/lib/utils"

/* Memphis input: thick black border, hard offset shadow, no rounding. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 border-[3px] border-ink bg-white px-4 py-1 text-base font-bold text-ink transition-all outline-none [box-shadow:4px_4px_0_0_var(--ink)] selection:bg-mhotpink selection:text-white placeholder:font-semibold placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:-translate-x-[2px] focus-visible:-translate-y-[2px] focus-visible:[box-shadow:6px_6px_0_0_var(--mhotpink)]",
        "aria-invalid:[box-shadow:4px_4px_0_0_var(--duored)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }

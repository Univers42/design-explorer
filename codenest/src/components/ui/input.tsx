import * as React from "react"

import { cn } from "@/lib/utils"

/** Neubrutalist input: hard black border, sharp corners, offset shadow. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-none border-[3px] border-ink bg-paper px-4 py-2 font-mono text-sm text-ink shadow-[4px_4px_0_0_var(--color-ink)] outline-none transition-all",
        "placeholder:font-mono placeholder:text-ink/45",
        "focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5 focus-visible:shadow-[6px_6px_0_0_var(--color-pink)]",
        "aria-invalid:bg-[#fff0ef] aria-invalid:shadow-[4px_4px_0_0_var(--color-destructive)]",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }

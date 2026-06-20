import * as React from "react"

import { cn } from "@/lib/utils"

/* Swiss-style input: square, hairline bottom rule emphasis, mono caret. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-none border border-line-soft bg-transparent px-4 py-2 text-[15px] text-ink transition-colors outline-none",
        "placeholder:text-mute placeholder:font-normal",
        "focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-accent",
        className
      )}
      {...props}
    />
  )
}

export { Input }

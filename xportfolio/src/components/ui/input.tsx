import * as React from "react"

import { cn } from "@/lib/utils"

// Swiss input: no box, just a baseline rule (drawn line), mono-ish caps placeholders.
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-none border-0 border-b border-line bg-transparent px-0 py-2 text-base text-ink",
        "transition-colors outline-none",
        "placeholder:text-ink-mute placeholder:font-mono placeholder:text-xs placeholder:uppercase placeholder:tracking-[0.14em]",
        "focus:border-accent focus-visible:outline-none",
        "aria-[invalid=true]:border-accent",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }

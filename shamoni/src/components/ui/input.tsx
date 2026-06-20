import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 border-4 border-ink bg-void px-3 py-1 font-terminal text-xl text-paper outline-none",
        "placeholder:text-[#7a6f95] selection:bg-magenta selection:text-ink",
        "focus-visible:bg-night",
        "aria-invalid:border-blood aria-invalid:bg-[#2a0d12]",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }

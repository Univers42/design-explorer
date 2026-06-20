import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-none border-brutal bg-paper px-4 py-2 font-mono text-base text-ink outline-none placeholder:text-ink/45 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:bg-yellow focus-visible:shadow-brutal-sm",
        "aria-invalid:bg-red aria-invalid:text-paper aria-invalid:placeholder:text-paper/70",
        className
      )}
      {...props}
    />
  )
}

export { Input }

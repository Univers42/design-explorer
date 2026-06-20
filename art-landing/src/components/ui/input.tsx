import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 border-[3px] border-ink bg-paper px-4 py-1 font-mono text-base text-ink shadow-hard transition-all outline-none placeholder:text-ink/45 focus-visible:-translate-x-[2px] focus-visible:-translate-y-[2px] focus-visible:bg-chaos-yellow focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
        "aria-invalid:bg-chaos-pink aria-invalid:shadow-hard-cyan",
        className
      )}
      {...props}
    />
  )
}

export { Input }

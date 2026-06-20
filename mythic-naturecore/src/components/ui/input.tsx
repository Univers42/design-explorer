import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-2xl border border-biolum/20 bg-void-2/60 px-4 py-2 text-base text-spore transition-all outline-none placeholder:text-mist/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-biolum/60 focus-visible:ring-[3px] focus-visible:ring-biolum/30 focus-visible:bg-void-2/90",
        "aria-invalid:border-cell-2/70 aria-invalid:ring-cell-2/20",
        className
      )}
      {...props}
    />
  )
}

export { Input }

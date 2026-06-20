import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 border-[3px] border-ink bg-paper px-4 py-1 text-base font-medium transition-[box-shadow,transform] outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:shadow-block focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5",
        "aria-invalid:border-destructive aria-invalid:bg-destructive/10",
        className
      )}
      {...props}
    />
  )
}

export { Input }

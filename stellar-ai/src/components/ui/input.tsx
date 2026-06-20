import * as React from "react"

import { cn } from "@/lib/utils"

// Micro-interactions: focus lifts the field with a ring + accent border, 140ms.
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 rounded-xl border border-input bg-white px-4 py-1 text-base outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "transition-[color,box-shadow,border-color,transform] duration-150 ease-out",
        "focus-visible:-translate-y-0.5 focus-visible:border-ai focus-visible:ring-[3px] focus-visible:ring-ai/25",
        "aria-[invalid=true]:border-error aria-[invalid=true]:ring-error/20",
        className
      )}
      {...props}
    />
  )
}

export { Input }

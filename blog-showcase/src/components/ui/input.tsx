import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-cell border border-cell-wall/70 bg-loam/60 px-4 py-2 text-sm text-sap shadow-inner outline-none transition-all placeholder:text-lichen",
        "focus-visible:border-chloro/70 focus-visible:ring-2 focus-visible:ring-chloro/30",
        "aria-invalid:border-petal/80 aria-invalid:ring-2 aria-invalid:ring-petal/30",
        className
      )}
      {...props}
    />
  )
}

export { Input }

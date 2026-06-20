import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 border border-cyan/25 bg-void/60 px-3 py-1 font-mono text-sm text-ink transition-all outline-none",
        "placeholder:text-faint selection:bg-cyan selection:text-void",
        "focus-visible:border-cyan focus-visible:shadow-[0_0_0_1px_rgba(0,229,255,0.4),0_0_18px_rgba(0,229,255,0.18)]",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-alert aria-invalid:shadow-[0_0_0_1px_rgba(255,45,94,0.5)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }

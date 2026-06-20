import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 border border-line bg-void/60 px-3 py-1 font-mono text-sm text-ink transition-[color,box-shadow] outline-none selection:bg-hud selection:text-void placeholder:text-ink-dim/60 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:border-hud focus-visible:shadow-[0_0_14px_rgba(0,240,255,0.25)]",
        "aria-invalid:border-alert aria-invalid:shadow-[0_0_14px_rgba(255,59,59,0.3)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }

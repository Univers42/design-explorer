import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 bg-[rgba(7,4,23,0.6)] px-4 py-2 font-hud text-sm tracking-wide text-[#eae6ff]",
        "border border-[rgba(25,227,255,0.3)] outline-none transition-all duration-150",
        "placeholder:text-[#6f689c] placeholder:tracking-[0.15em] placeholder:uppercase placeholder:text-xs",
        "focus-visible:border-[#19e3ff] focus-visible:shadow-[0_0_18px_rgba(25,227,255,0.45),inset_0_0_12px_rgba(25,227,255,0.08)]",
        "aria-invalid:border-[#ff2e97] aria-invalid:shadow-[0_0_18px_rgba(255,46,151,0.45)]",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }

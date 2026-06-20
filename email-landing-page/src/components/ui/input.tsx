import * as React from "react"

import { cn } from "@/lib/utils"

// Pressed / inset field — looks carved into the metal surface.
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-xl border border-silver/15 bg-[#070c16] px-4 py-1 text-base text-silver-2 shadow-press outline-none transition-all duration-300",
        "placeholder:text-silver/40 selection:bg-gold/30 selection:text-[#1a1304]",
        "focus-visible:border-gold/45 focus-visible:ring-[3px] focus-visible:ring-gold/25",
        "aria-invalid:border-burgundy aria-invalid:ring-burgundy/30",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }

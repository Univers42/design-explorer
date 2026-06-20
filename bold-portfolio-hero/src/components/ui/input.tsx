import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-xl border border-white/30 bg-white/10 px-4 py-1 text-base text-white backdrop-blur-md transition-all duration-300 outline-none placeholder:text-white/60 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-white/70 focus-visible:bg-white/15 focus-visible:ring-[3px] focus-visible:ring-white/40",
        "aria-invalid:border-[#ffd2c2] aria-invalid:ring-[#ffd2c2]/40",
        className
      )}
      {...props}
    />
  )
}

export { Input }

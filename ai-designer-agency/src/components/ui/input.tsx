import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 border border-black bg-white px-4 py-2 font-body text-base text-black outline-none",
        "placeholder:text-neutral-400 placeholder:font-mono placeholder:text-sm placeholder:uppercase placeholder:tracking-[0.14em]",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2",
        "aria-[invalid=true]:bg-black aria-[invalid=true]:text-white aria-[invalid=true]:placeholder:text-neutral-400",
        "disabled:pointer-events-none disabled:opacity-40",
        className
      )}
      {...props}
    />
  )
}

export { Input }

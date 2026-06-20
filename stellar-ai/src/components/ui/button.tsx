import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

// Micro-interactions: every button has press feedback (lift on hover, depress on
// :active) via the .press utility + a ring-grow focus state.
const buttonVariants = cva(
  "press sheen inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-medium whitespace-nowrap outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-zinc-800 shadow-[0_1px_2px_rgba(0,0,0,0.18)] hover:shadow-[0_8px_20px_-6px_rgba(0,0,0,0.35)]",
        ai: "bg-ai text-white hover:bg-indigo-600 shadow-[0_1px_2px_rgba(99,102,241,0.4)] hover:shadow-[0_10px_24px_-8px_rgba(99,102,241,0.6)]",
        outline:
          "border border-border bg-white text-foreground hover:border-zinc-300 hover:bg-zinc-50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-zinc-200",
        ghost: "hover:bg-secondary hover:text-foreground",
        link: "ul-grow text-foreground p-0 h-auto",
      },
      size: {
        default: "h-10 px-5 py-2.5 has-[>svg]:px-4",
        sm: "h-8 gap-1.5 px-3.5 text-[13px] has-[>svg]:px-3",
        lg: "h-12 px-7 text-base has-[>svg]:px-5",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

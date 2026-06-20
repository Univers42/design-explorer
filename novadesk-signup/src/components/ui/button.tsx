import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "gaze inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-pill text-sm font-semibold outline-none transition-all focus-visible:ring-[3px] focus-visible:ring-ring/45 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // Bright "system white" glass pill — primary spatial action
        default:
          "bg-white text-[#0b0d16] shadow-[0_8px_30px_rgba(255,255,255,0.18)] hover:bg-white/92",
        // Vibrant blue active accent
        accent:
          "bg-[var(--accent-blue)] text-white shadow-[0_10px_34px_rgba(76,141,255,0.45)] hover:brightness-110",
        // Translucent glass button
        glass:
          "glass-cell text-foreground hover:bg-white/14 hover:border-white/25",
        outline:
          "border border-white/25 bg-white/5 text-foreground backdrop-blur-md hover:bg-white/12",
        ghost: "text-foreground/80 hover:bg-white/8 hover:text-foreground",
        link: "text-[var(--accent-blue)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 gap-1.5 px-4",
        lg: "h-13 px-8 text-base",
        icon: "size-11",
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

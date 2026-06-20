import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full text-sm font-medium whitespace-nowrap transition-all outline-none cursor-pointer focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[inset_0_-4px_4px_rgba(255,255,255,0.39),0_8px_20px_-6px_rgba(8,113,231,0.55)] hover:-translate-y-0.5 hover:shadow-[inset_0_-4px_4px_rgba(255,255,255,0.39),0_14px_28px_-8px_rgba(8,113,231,0.7)]",
        accent:
          "bg-accent text-accent-foreground shadow-[inset_0_-4px_4px_rgba(255,255,255,0.35),0_8px_20px_-6px_rgba(234,88,12,0.55)] hover:-translate-y-0.5 hover:shadow-[inset_0_-4px_4px_rgba(255,255,255,0.35),0_14px_28px_-8px_rgba(234,88,12,0.7)]",
        outline:
          "border-2 border-foreground/15 bg-card text-foreground shadow-[3px_3px_0_0_rgba(26,26,26,0.08)] hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-[5px_5px_0_0_rgba(26,26,26,0.12)]",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/70",
        ghost: "hover:bg-muted hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2 has-[>svg]:px-5",
        sm: "h-9 gap-1.5 px-4 has-[>svg]:px-3",
        lg: "h-13 px-8 text-base has-[>svg]:px-6",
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

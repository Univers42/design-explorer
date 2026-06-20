import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "pix-btn inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 border-4 border-ink font-pixel uppercase whitespace-nowrap outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-magenta text-ink pix-shadow hover:bg-[#ff5aa3]",
        cyan: "bg-cyan text-ink pix-shadow hover:bg-[#5cefff]",
        gold: "bg-gold text-ink pix-shadow hover:bg-[#ffe06b]",
        lime: "bg-lime text-ink pix-shadow hover:bg-[#ccff6b]",
        outline: "bg-night text-paper pix-shadow hover:bg-dusk",
        ghost: "border-transparent bg-transparent text-paper hover:bg-dusk",
      },
      size: {
        default: "h-12 px-6 text-[11px] tracking-wide",
        sm: "h-9 px-4 text-[9px]",
        lg: "h-14 px-8 text-[13px] tracking-wide",
        icon: "size-12",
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

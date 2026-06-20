import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/* Flat Design button: solid fills, NO shadow, NO gradient, 2px radius,
   fast color-only hover. Color carries hierarchy. */
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[2px] text-[15px] font-semibold tracking-tight whitespace-nowrap flat-t outline-none focus-visible:outline-3 focus-visible:outline-ink focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // off-white -> pure white on hover (spec)
        default: "bg-bone text-ink hover:bg-paper",
        ink: "bg-ink text-paper hover:bg-ink/85",
        buzz: "bg-buzz text-ink hover:bg-buzz/85",
        flame: "bg-flame text-paper hover:bg-flame/85",
        sky: "bg-sky text-paper hover:bg-sky/85",
        outline: "bg-transparent text-ink border-2 border-ink hover:bg-ink hover:text-paper",
        ghostWhite: "bg-white/10 text-paper hover:bg-white/20",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4",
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

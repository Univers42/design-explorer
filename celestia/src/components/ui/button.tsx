import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-all outline-none focus-visible:ring-2 focus-visible:ring-hud focus-visible:ring-offset-2 focus-visible:ring-offset-void disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 chamfer",
  {
    variants: {
      variant: {
        default:
          "bg-hud/90 text-void shadow-[0_0_18px_rgba(0,240,255,0.45)] hover:bg-hud hover:shadow-[0_0_26px_rgba(0,240,255,0.7)]",
        outline:
          "border border-hud/60 bg-hud/5 text-hud hover:bg-hud/15 hover:border-hud hover:shadow-[0_0_18px_rgba(0,240,255,0.3)]",
        ghost:
          "text-ink-dim hover:text-hud hover:bg-hud/5",
        amber:
          "bg-amber/90 text-void shadow-[0_0_18px_rgba(255,179,26,0.4)] hover:bg-amber",
        link: "text-hud underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 px-3",
        lg: "h-12 px-7 text-sm",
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

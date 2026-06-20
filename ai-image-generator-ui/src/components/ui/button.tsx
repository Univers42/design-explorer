import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-[0.18em] transition-all outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-void disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "chamfer-sm bg-cyan text-void shadow-[0_0_18px_rgba(0,229,255,0.4)] hover:bg-cyan/85 hover:shadow-[0_0_30px_rgba(0,229,255,0.6)]",
        outline:
          "chamfer-sm border border-cyan/40 bg-cyan/5 text-cyan hover:border-cyan hover:bg-cyan/12 hover:shadow-[0_0_18px_rgba(0,229,255,0.3)]",
        alert:
          "chamfer-sm bg-alert text-void shadow-[0_0_18px_rgba(255,45,94,0.45)] hover:bg-alert/85",
        ghost: "text-muted hover:text-cyan hover:bg-cyan/8",
        secondary:
          "chamfer-sm border border-faint/60 bg-panel text-ink hover:border-cyan/50 hover:text-cyan",
        link: "text-cyan underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 gap-1.5 px-4 text-[0.65rem]",
        lg: "h-13 px-8 text-sm",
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

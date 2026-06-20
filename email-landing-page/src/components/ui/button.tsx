import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

// 3D & Hyperrealism button — tactile, extruded surfaces that physically
// depress on click. Multi-layer shadows + bevel highlights.
const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-semibold whitespace-nowrap outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:translate-y-[2px] active:scale-[0.985] focus-visible:ring-[3px] focus-visible:ring-gold/45 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bevel-gold shadow-gold text-[#241a02] hover:-translate-y-[1px] hover:brightness-[1.06]",
        metal:
          "surface-metal shadow-extrude text-silver-2 hover:-translate-y-[1px] hover:brightness-110",
        glass:
          "surface-glass shadow-extrude text-silver-2 hover:-translate-y-[1px] hover:brightness-110",
        ghost:
          "text-silver-2/80 hover:bg-white/5 hover:text-silver-2",
        link: "text-gold underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 gap-1.5 rounded-lg px-4",
        lg: "h-13 rounded-2xl px-8 text-base",
        icon: "size-11 rounded-xl",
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
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

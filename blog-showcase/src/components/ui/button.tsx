import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-display font-semibold transition-all outline-none focus-visible:ring-2 focus-visible:ring-chloro/70 focus-visible:ring-offset-2 focus-visible:ring-offset-abyss disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // bioluminescent living pill
        default:
          "rounded-pod bg-chloro text-abyss shadow-[0_10px_30px_-10px_rgba(52,232,158,0.7)] hover:scale-[1.03] hover:shadow-[0_14px_40px_-8px_rgba(52,232,158,0.85)]",
        spore:
          "rounded-pod bg-spore text-abyss hover:scale-[1.03] hover:bg-biolum",
        outline:
          "rounded-pod border border-chloro/40 bg-transparent text-sap hover:border-chloro hover:bg-chloro/10 hover:scale-[1.02]",
        ghost: "rounded-pod text-fern hover:bg-membrane/60 hover:text-sap",
      },
      size: {
        default: "h-11 px-6 text-sm",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        icon: "size-11 rounded-full",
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

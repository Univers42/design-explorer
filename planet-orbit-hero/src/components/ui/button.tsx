import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-accent/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // Cinematic primary: indigo with an accent glow
        default:
          "rounded-full bg-accent text-white shadow-[0_0_0_1px_rgba(94,106,210,0.6),0_8px_30px_-6px_rgba(94,106,210,0.55)] hover:bg-[#6b76e0] hover:shadow-[0_0_0_1px_rgba(94,106,210,0.8),0_10px_44px_-6px_rgba(94,106,210,0.7)]",
        // Frosted glass secondary
        glass:
          "rounded-full glass text-foreground hover:bg-white/[0.06] hover:border-white/15",
        ghost:
          "rounded-full text-foreground/80 hover:bg-white/[0.05] hover:text-foreground",
        link: "text-accent underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2.5 text-[0.95rem]",
        sm: "h-9 rounded-full px-4 text-sm",
        lg: "h-12 px-7 text-base",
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

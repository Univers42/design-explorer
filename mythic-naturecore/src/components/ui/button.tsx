import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap text-sm font-medium tracking-wide transition-all duration-300 outline-none focus-visible:ring-[3px] focus-visible:ring-biolum/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 active:scale-[0.97]",
  {
    variants: {
      variant: {
        default:
          "rounded-full bg-gradient-to-r from-chloro via-biolum to-biolum-2 text-void font-semibold shadow-[0_14px_40px_-12px_rgba(0,255,224,0.55)] hover:shadow-[0_18px_55px_-10px_rgba(0,255,65,0.6)] hover:brightness-110",
        outline:
          "rounded-full border border-biolum/40 bg-bark/30 text-spore backdrop-blur-sm hover:bg-bark/60 hover:border-biolum/70 hover:text-white",
        ghost:
          "rounded-full text-mist hover:bg-bark/40 hover:text-spore",
        cell:
          "rounded-full bg-gradient-to-r from-cell to-cell-2 text-void font-semibold shadow-[0_14px_40px_-12px_rgba(255,111,165,0.55)] hover:brightness-110",
        link: "text-biolum underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-8 text-base",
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

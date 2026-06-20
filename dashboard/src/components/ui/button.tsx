import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/* Vibrant & Block-based button: hard 3px border, offset shadow, press-into effect. */
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[14px] border-[3px] border-ink font-display font-bold uppercase tracking-wide transition-all duration-150 outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5 active:translate-x-[4px] active:translate-y-[4px]",
  {
    variants: {
      variant: {
        default:
          "bg-neon text-ink shadow-[5px_5px_0_0_#0b0b0f] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[8px_8px_0_0_#0b0b0f] active:shadow-[2px_2px_0_0_#0b0b0f]",
        pink: "bg-pink text-white shadow-[5px_5px_0_0_#0b0b0f] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[8px_8px_0_0_#0b0b0f] active:shadow-[2px_2px_0_0_#0b0b0f]",
        purple:
          "bg-purple text-white shadow-[5px_5px_0_0_#0b0b0f] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[8px_8px_0_0_#0b0b0f] active:shadow-[2px_2px_0_0_#0b0b0f]",
        cyan: "bg-cyan text-ink shadow-[5px_5px_0_0_#0b0b0f] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[8px_8px_0_0_#0b0b0f] active:shadow-[2px_2px_0_0_#0b0b0f]",
        ink: "bg-ink text-paper shadow-[5px_5px_0_0_#bf00ff] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[8px_8px_0_0_#bf00ff] active:shadow-[2px_2px_0_0_#bf00ff]",
        outline:
          "bg-paper text-ink shadow-[4px_4px_0_0_#0b0b0f] hover:bg-sun hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0_0_#0b0b0f] active:shadow-[2px_2px_0_0_#0b0b0f]",
        ghost:
          "border-transparent shadow-none hover:bg-ink/5 active:translate-x-0 active:translate-y-0",
      },
      size: {
        default: "h-12 px-6 text-sm",
        sm: "h-10 px-4 text-xs",
        lg: "h-14 px-8 text-base",
        icon: "size-12 rounded-full",
        "icon-sm": "size-10 rounded-full",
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

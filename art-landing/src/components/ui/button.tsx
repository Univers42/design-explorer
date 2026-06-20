import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap border-[3px] border-ink font-black uppercase tracking-tight transition-all outline-none focus-visible:outline-4 focus-visible:outline-offset-3 focus-visible:outline-chaos-blue disabled:pointer-events-none disabled:opacity-50 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default:
          "bg-chaos-pink text-ink shadow-hard hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-hard-lg hover:bg-chaos-green",
        green:
          "bg-chaos-green text-ink shadow-hard hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-hard-lg hover:bg-chaos-yellow",
        blue:
          "bg-chaos-blue text-paper shadow-hard-pink hover:-translate-x-[2px] hover:-translate-y-[2px] hover:bg-chaos-purple",
        yellow:
          "bg-chaos-yellow text-ink shadow-hard hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-hard-lg hover:bg-chaos-cyan",
        ink: "bg-ink text-paper shadow-hard-cyan hover:-translate-x-[2px] hover:-translate-y-[2px] hover:bg-chaos-purple",
        ghost:
          "border-transparent bg-transparent shadow-none hover:bg-ink hover:text-paper",
      },
      size: {
        default: "h-12 px-6 text-sm",
        sm: "h-10 px-4 text-xs",
        lg: "h-16 px-10 text-lg",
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

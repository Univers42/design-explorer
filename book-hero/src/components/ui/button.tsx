import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 active:scale-[0.97]",
  {
    variants: {
      variant: {
        // Vibrant gradient pill that pops against frosted glass
        default:
          "bg-gradient-to-br from-violet to-fuchsia text-white shadow-[0_10px_30px_-8px_rgba(124,58,237,0.6)] hover:shadow-[0_16px_40px_-10px_rgba(192,38,211,0.7)] hover:brightness-105",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/30",
        // The signature frosted-glass button
        glass:
          "border border-[var(--glass-border)] bg-[var(--glass-fill)] text-foreground backdrop-blur-xl saturate-150 shadow-[0_1px_0_0_rgba(255,255,255,0.7)_inset,0_12px_30px_-16px_rgba(76,29,149,0.45)] hover:bg-[var(--glass-fill-strong)]",
        outline:
          "border border-[var(--glass-border)] bg-white/30 text-foreground backdrop-blur-md hover:bg-white/55",
        secondary:
          "bg-secondary text-secondary-foreground backdrop-blur-md hover:bg-white/70",
        ghost:
          "text-foreground hover:bg-white/45 hover:backdrop-blur-md",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2 has-[>svg]:px-5",
        sm: "h-9 gap-1.5 px-4 has-[>svg]:px-3",
        lg: "h-13 px-8 text-base has-[>svg]:px-6",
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

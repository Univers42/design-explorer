import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "nb-press inline-flex cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap border-[3px] border-ink font-700 outline-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-pop-yellow text-ink nb-shadow",
        red: "bg-pop-red text-white nb-shadow",
        blue: "bg-pop-blue text-white nb-shadow",
        cyan: "bg-pop-cyan text-ink nb-shadow",
        dark: "bg-ink text-pop-yellow nb-shadow",
        white: "bg-white text-ink nb-shadow",
      },
      size: {
        default: "h-12 px-6 text-base",
        sm: "h-10 px-4 text-sm",
        lg: "h-14 px-8 text-lg",
        icon: "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
)
Button.displayName = "Button"

export { Button, buttonVariants }

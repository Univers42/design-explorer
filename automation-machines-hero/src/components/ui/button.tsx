import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/* Material You (MD3) button: pill geometry, tonal fills, state layers, scale-on-press */
const buttonVariants = cva(
  "md3-state inline-flex items-center justify-center gap-2 rounded-full font-semibold cursor-pointer select-none whitespace-nowrap transition-[box-shadow,transform] duration-200 ease-[var(--ease-emphasized)] active:scale-[0.96] disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none",
  {
    variants: {
      variant: {
        filled:
          "bg-[var(--color-primary)] text-[var(--color-on-primary)] md3-elev-1 hover:md3-elev-2",
        tonal:
          "bg-[var(--color-secondary-container)] text-[var(--color-on-secondary-container)] hover:md3-elev-1",
        tertiary:
          "bg-[var(--color-tertiary-container)] text-[var(--color-on-tertiary-container)] hover:md3-elev-1",
        outlined:
          "bg-transparent text-[var(--color-primary)] border border-[var(--color-outline)] hover:bg-[color-mix(in_srgb,var(--color-primary)_8%,transparent)]",
        text: "bg-transparent text-[var(--color-primary)]",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-[0.9375rem]",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: { variant: "filled", size: "md" },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
)
Button.displayName = "Button"

export { buttonVariants }

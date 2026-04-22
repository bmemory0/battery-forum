import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline"
  size?: "sm" | "md" | "lg"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-normal)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:bg-[var(--color-neutral-98)] disabled:text-[rgba(55,56,60,0.16)]",
          {
            // Variants
            "bg-[var(--color-primary-normal)] text-white hover:bg-[var(--color-primary-strong)] active:bg-[var(--color-primary-heavy)]":
              variant === "primary",
            "bg-[var(--color-neutral-98)] text-[var(--color-neutral-12)] hover:bg-[var(--color-neutral-96)]":
              variant === "secondary",
            "bg-transparent text-[var(--color-neutral-12)] hover:bg-[var(--color-neutral-99)]":
              variant === "ghost",
            "bg-[var(--color-status-negative)] text-white hover:bg-[#E52222]":
              variant === "danger",
            "bg-transparent border border-[var(--color-line-normal)] text-[var(--color-primary-normal)] hover:bg-[var(--color-primary-alt)]":
              variant === "outline",

            // Sizes
            "h-[28px] px-3 text-[12px]": size === "sm",
            "h-[40px] px-[18px] text-[14px]": size === "md",
            "h-[52px] px-6 text-[16px]": size === "lg",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }

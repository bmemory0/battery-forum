import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "primary" | "positive" | "negative" | "cautionary" | "violet" | "neutral"
}

function Badge({ className, variant = "neutral", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "bg-[#EAF2FE] text-[#0054D1]": variant === "primary",
          "bg-[#D9FFE6] text-[#006E25]": variant === "positive",
          "bg-[#FEECEC] text-[#B20C0C]": variant === "negative",
          "bg-[#FEF4E6] text-[#9C5800]": variant === "cautionary",
          "bg-[#F0ECFE] text-[#6541F2]": variant === "violet",
          "bg-[#F4F4F5] text-[#46474C]": variant === "neutral",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }

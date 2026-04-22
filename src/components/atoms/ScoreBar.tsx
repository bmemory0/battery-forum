import * as React from "react"
import { cn } from "@/lib/utils"

export function ScoreBar({
  score,
  label,
  maxScore = 10,
  className,
}: {
  score: number
  label: string
  maxScore?: number
  className?: string
}) {
  const percentage = Math.min(Math.max((score / maxScore) * 100, 0), 100)
  
  // Decide color based on score
  const colorClass = 
    percentage >= 80 ? "bg-[var(--color-status-positive)]" :
    percentage >= 60 ? "bg-[var(--color-status-cautionary)]" :
    "bg-[var(--color-status-negative)]"

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="wds-label-2 text-[var(--color-label-neutral)] w-14">{label}</span>
      <div className="h-1.5 flex-1 bg-[var(--color-neutral-94)] rounded-full overflow-hidden">
        <div 
          className={cn("h-full rounded-full", colorClass)} 
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="wds-label-1 text-[var(--color-label-strong)] w-6 text-right">{score.toFixed(1)}</span>
    </div>
  )
}

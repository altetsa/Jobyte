import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "accent" | "purple" | "yellow" | "hot"
  size?: "sm" | "md"
  dot?: boolean
}

/**
 * Astryx Badge Component (Meta Design System - astryx.atmeta.com/components/Badge)
 * Compact pill geometry, subtle borders, optional status indicator dot.
 */
export function Badge({
  className,
  variant = "default",
  size = "md",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default: "bg-[#163300] text-white border-transparent",
    secondary: "bg-[#163300]/5 text-[#163300] border-black/[0.04]",
    outline: "border-black/15 text-[#454745] bg-transparent",
    accent: "bg-[#9fe870]/25 text-[#163300] border-[#9fe870]/40 font-semibold",
    purple: "bg-[#8465de]/15 text-[#7252cb] border-[#8465de]/25 font-semibold",
    yellow: "bg-[#ffeb69]/40 text-[#163300] border-[#ffeb69]/60 font-semibold",
    hot: "bg-[#ff4d4f]/10 text-[#d9363e] border-[#ff4d4f]/25 font-semibold",
  }

  const sizes = {
    sm: "px-2 py-0.5 text-[11px] leading-tight",
    md: "px-2.5 py-0.5 text-xs leading-normal",
  }

  const dotColors = {
    default: "bg-white",
    secondary: "bg-[#163300]",
    outline: "bg-[#454745]",
    accent: "bg-[#5faf2d]",
    purple: "bg-[#8465de]",
    yellow: "bg-[#e5b800]",
    hot: "bg-[#ff4d4f]",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium border transition-colors select-none shrink-0",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn("size-1.5 rounded-full shrink-0", dotColors[variant])}
          aria-hidden="true"
        />
      )}
      {children}
    </div>
  )
}

import * as React from "react"
import { cn } from "@/lib/utils"

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevation?: "none" | "low" | "med"
  interactive?: boolean
}

/**
 * Astryx Card Component (Meta Design System - astryx.atmeta.com/components/Card)
 * Clean neutral surface with subtle 8% border, rounded-2xl geometry, and tactile interactive states.
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, elevation = "low", interactive = false, ...props }, ref) => {
    const elevations = {
      none: "border border-black/[0.06] shadow-none",
      low: "border border-black/[0.08] shadow-xs",
      med: "border border-black/[0.1] shadow-md",
    }

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-2xl bg-white text-[#163300] transition-all duration-200",
          elevations[elevation],
          interactive &&
            "cursor-pointer hover:border-black/[0.16] hover:shadow-md active:scale-[0.99]",
          className
        )}
        {...props}
      />
    )
  }
)
Card.displayName = "Card"

export const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-5 sm:p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

export const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "font-semibold leading-snug tracking-tight text-[#163300] text-lg sm:text-xl",
      className
    )}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-xs sm:text-sm text-[#868685] leading-relaxed", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

export const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-5 sm:p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

export const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center justify-between p-5 sm:p-6 pt-0 border-t border-black/[0.04] mt-auto",
      className
    )}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

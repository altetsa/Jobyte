import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "default"
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "destructive"
    | "accent"
    | "purple"
    | "link"
  size?: "default" | "sm" | "lg" | "icon" | "icon-sm"
  elevation?: "none" | "low" | "med" | "floating"
  loading?: boolean
  leadingIcon?: React.ReactNode
  endContent?: React.ReactNode
}

/**
 * Astryx Button Component (Meta Design System - astryx.atmeta.com)
 * Features tactile active scale, crisp borders, inner elevation, and slot support.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      elevation = "none",
      loading = false,
      leadingIcon,
      endContent,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    // Normalize primary to default
    const normalizedVariant = variant === "primary" ? "default" : variant

    const baseStyles =
      "inline-flex items-center justify-center font-medium select-none transition-all duration-150 ease-out " +
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2 " +
      "disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer"

    const variants = {
      default:
        "bg-[#163300] text-white hover:bg-[#204403] active:bg-[#122800] ring-1 ring-inset ring-white/10 shadow-xs hover:shadow",
      secondary:
        "bg-white text-[#163300] hover:bg-[#f2f5f4] active:bg-[#e7eae9] border border-black/10 shadow-2xs hover:border-black/20",
      outline:
        "border border-black/15 bg-transparent text-[#163300] hover:bg-black/5 active:bg-black/10",
      ghost:
        "bg-transparent text-[#163300] hover:bg-black/5 active:bg-black/10",
      destructive:
        "bg-[#dc2626] text-white hover:bg-[#b91c1c] active:bg-[#991b1b] shadow-xs",
      accent:
        "bg-[#9fe870] text-[#163300] hover:bg-[#8ee05b] active:bg-[#7dcc4d] shadow-xs font-semibold",
      purple:
        "bg-[#8465de] text-white hover:bg-[#7252cb] active:bg-[#6042b5] shadow-xs",
      link:
        "text-[#163300] underline-offset-4 hover:underline p-0 h-auto font-normal active:scale-100",
    }

    const sizes = {
      default: "h-10 px-4 text-sm rounded-xl gap-2",
      sm: "h-8 px-3 text-xs rounded-lg gap-1.5",
      lg: "h-12 px-6 text-base rounded-xl gap-2.5",
      icon: "size-10 rounded-xl p-0 flex items-center justify-center shrink-0",
      "icon-sm": "size-8 rounded-lg p-0 flex items-center justify-center shrink-0",
    }

    const elevations = {
      none: "",
      low: "shadow-xs hover:shadow-sm",
      med: "shadow-md hover:shadow-lg",
      floating: "shadow-lg hover:shadow-xl ring-1 ring-black/5",
    }

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          baseStyles,
          variants[normalizedVariant],
          sizes[size],
          elevations[elevation],
          className
        )}
        {...props}
      >
        {loading ? (
          <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent shrink-0" />
        ) : (
          leadingIcon && <span className="shrink-0">{leadingIcon}</span>
        )}
        {children}
        {endContent && <span className="shrink-0 ml-1">{endContent}</span>}
      </button>
    )
  }
)
Button.displayName = "Button"

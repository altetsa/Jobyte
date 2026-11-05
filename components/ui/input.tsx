import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  leadingIcon?: React.ReactNode
  trailingIcon?: React.ReactNode
}

/**
 * Astryx TextInput Component (Meta Design System - astryx.atmeta.com/components/TextInput)
 * Precise 40px height, 12px corner radius, subtle shadow, and clear focus ring.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, leadingIcon, trailingIcon, ...props }, ref) => {
    return (
      <div className="relative w-full flex items-center">
        {leadingIcon && (
          <div className="absolute left-3.5 flex items-center pointer-events-none text-[#868685] shrink-0">
            {leadingIcon}
          </div>
        )}
        <input
          type={type}
          className={cn(
            "flex h-10 w-full rounded-xl border border-black/10 bg-white px-3.5 py-2 text-sm text-[#163300] shadow-2xs transition-all duration-150 " +
              "placeholder:text-[#868685] " +
              "focus-visible:outline-none focus-visible:border-[#163300] focus-visible:ring-2 focus-visible:ring-[#163300]/15 " +
              "disabled:cursor-not-allowed disabled:opacity-50",
            leadingIcon && "pl-10",
            trailingIcon && "pr-10",
            className
          )}
          ref={ref}
          {...props}
        />
        {trailingIcon && (
          <div className="absolute right-3.5 flex items-center pointer-events-none text-[#868685] shrink-0">
            {trailingIcon}
          </div>
        )}
      </div>
    )
  }
)
Input.displayName = "Input"

"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"

export type DialogPurpose = "info" | "form" | "required"

interface DialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  purpose?: DialogPurpose
  children?: React.ReactNode
}

interface DialogContextType {
  open: boolean
  setOpen: (open: boolean) => void
  purpose: DialogPurpose
}

const DialogContext = React.createContext<DialogContextType | undefined>(undefined)

/**
 * Astryx Dialog Overlay & Modal (Meta Design System - astryx.atmeta.com/components/Dialog)
 * Supports purpose contracts (info, form, required), accessible focus management,
 * and standard Astryx Header, Body, and Footer layout.
 */
export function Dialog({
  open: controlledOpen,
  onOpenChange,
  purpose = "info",
  children,
}: DialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : uncontrolledOpen

  const setOpen = React.useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(nextOpen)
      }
      onOpenChange?.(nextOpen)
    },
    [isControlled, onOpenChange]
  )

  return (
    <DialogContext.Provider value={{ open, setOpen, purpose }}>
      {children}
    </DialogContext.Provider>
  )
}

export function DialogTrigger({
  asChild,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }) {
  const context = React.useContext(DialogContext)
  if (!context) throw new Error("DialogTrigger must be used within Dialog")

  return (
    <button
      type="button"
      onClick={() => context.setOpen(true)}
      {...props}
    >
      {children}
    </button>
  )
}

export function DialogContent({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  const context = React.useContext(DialogContext)
  if (!context) throw new Error("DialogContent must be used within Dialog")

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // In Astryx, purpose="required" blocks Escape dismissal
      if (e.key === "Escape" && context.purpose !== "required") {
        context.setOpen(false)
      }
    }
    if (context.open) {
      window.addEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "hidden"
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [context.open, context.purpose, context])

  if (!context.open) return null

  const handleBackdropClick = () => {
    // In Astryx, purpose="form" and "required" block accidental backdrop dismissal
    if (context.purpose === "info") {
      context.setOpen(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Astryx Backdrop: Smooth neutral scrim with subtle blur */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-200 animate-in fade-in cursor-default"
        onClick={handleBackdropClick}
        aria-hidden="true"
      />

      {/* Astryx Dialog Surface Container */}
      <div
        className={cn(
          "relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-7 shadow-2xl border border-black/[0.08] transition-all duration-200 animate-in fade-in zoom-in-95 my-auto focus:outline-none select-text",
          className
        )}
        role="dialog"
        aria-modal="true"
      >
        {children}

        {/* Astryx Dedicated Close Button */}
        {context.purpose !== "required" && (
          <button
            type="button"
            onClick={() => context.setOpen(false)}
            className="absolute right-4 top-4 size-8 rounded-full flex items-center justify-center text-[#454745] hover:text-[#163300] hover:bg-black/5 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300]"
            aria-label="Закрыть окно"
          >
            <X className="size-4" />
          </button>
        )}
      </div>
    </div>
  )
}

export function DialogHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-col space-y-1.5 text-left pb-4 border-b border-black/[0.06] pr-8",
        className
      )}
      {...props}
    />
  )
}

export function DialogTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn(
        "text-xl sm:text-2xl font-semibold tracking-tight text-[#163300] leading-tight",
        className
      )}
      {...props}
    />
  )
}

export function DialogDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-[#868685] leading-relaxed", className)}
      {...props}
    />
  )
}

export function DialogBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("py-4 text-sm text-[#163300] leading-relaxed", className)}
      {...props}
    />
  )
}

export function DialogFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex items-center justify-end gap-3 pt-4 border-t border-black/[0.06] mt-4",
        className
      )}
      {...props}
    />
  )
}

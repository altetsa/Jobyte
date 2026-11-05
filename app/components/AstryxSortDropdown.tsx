"use client"

import React, { useState, useRef, useEffect } from "react"
import { ChevronDown, ArrowUpDown, Check } from "lucide-react"

export interface SortOption<T extends string = string> {
  value: T
  label: string
}

interface AstryxSortDropdownProps<T extends string = string> {
  value: T
  onChange: (value: T) => void
  options: SortOption<T>[]
  label?: string
  className?: string
  style?: React.CSSProperties
  variant?: "default" | "search"
}

/**
 * AstryxSortDropdown Component
 * Implements the Meta Astryx / Jobyte high-craft dropdown standard:
 * - variant="search": h-14, rounded-2xl, border border-black/[0.08] bg-white shadow-xs
 *   Exact same height as search input, card-width matching the right boundary.
 * - variant="default": compact h-10 pill
 */
export function AstryxSortDropdown<T extends string = string>({
  value,
  onChange,
  options,
  label = "Сортировка",
  className = "",
  style,
  variant = "default",
}: AstryxSortDropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const currentOption = options.find((opt) => opt.value === value) || options[0]

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  const isSearch = variant === "search"

  return (
    <div ref={dropdownRef} style={style} className={`relative inline-block text-left select-none ${className}`}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={
          isSearch
            ? `w-full h-14 px-4 sm:px-5 rounded-2xl border flex items-center justify-between gap-2.5 text-sm transition-all duration-200 cursor-pointer shadow-xs ${
                isOpen
                  ? "bg-white border-[#163300] ring-2 ring-[#163300]/15 text-[#163300]"
                  : "bg-white border-black/[0.08] hover:border-[#163300]/30 hover:bg-[#FAF9F5] text-[#163300]"
              }`
            : `h-10 px-3.5 rounded-xl border flex items-center gap-2 text-xs transition-all duration-200 cursor-pointer shadow-2xs ${
                isOpen
                  ? "bg-[#F8F7F1] border-[#163300] text-[#163300] ring-2 ring-[#163300]/10"
                  : "bg-white border-black/[0.08] hover:border-[#163300]/30 hover:bg-[#F8F7F1] text-[#163300]"
              }`
        }
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2 min-w-0 truncate">
          <ArrowUpDown
            className={`${isSearch ? "size-4 text-[#163300]" : "size-3.5 text-[#163300]/70"} shrink-0`}
          />
          <span className="text-[#868685] font-normal truncate hidden sm:inline">{label}:</span>
          <span className="font-semibold text-[#163300] truncate">
            {currentOption?.label}
          </span>
        </div>
        <ChevronDown
          className={`size-4 text-[#163300]/70 transition-transform duration-200 shrink-0 ml-1 ${
            isOpen ? "rotate-180 text-[#163300]" : ""
          }`}
        />
      </button>

      {/* Popover Menu */}
      {isOpen && (
        <div
          className={`absolute right-0 top-full mt-2 ${
            isSearch ? "w-full min-w-[240px] sm:min-w-[280px]" : "w-60 sm:w-64"
          } bg-white rounded-2xl border border-black/[0.08] shadow-xl shadow-black/[0.08] p-1.5 z-50 animate-in fade-in-0 zoom-in-95 duration-150`}
        >
          <div className="px-3 py-1.5 text-[11px] font-semibold text-[#868685] uppercase tracking-wider border-b border-black/[0.04] mb-1">
            {label}
          </div>
          <div className="flex flex-col gap-0.5" role="listbox">
            {options.map((option) => {
              const isSelected = option.value === value
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value)
                    setIsOpen(false)
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition-all text-left cursor-pointer ${
                    isSelected
                      ? "bg-[#163300] text-white font-semibold shadow-xs"
                      : "text-[#454745] hover:text-[#163300] hover:bg-[#F2F5F4] font-medium"
                  }`}
                  role="option"
                  aria-selected={isSelected}
                >
                  <span className="truncate pr-2">{option.label}</span>
                  {isSelected && (
                    <Check className="size-4 text-[#9FE870] shrink-0" strokeWidth={2.5} />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

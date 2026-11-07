"use client"

import React, { useState, useRef, useEffect } from "react"
import { ChevronDown, ArrowUpDown, Check, Crown } from "lucide-react"

export type SortValue = string

export interface SortOption<T extends string = string> {
  value: T
  label: string
  sublabel?: string
  isPro?: boolean
  disabled?: boolean
}

interface AstryxSortDropdownProps<T extends string = string> {
  value: T
  onChange: (value: T) => void
  options?: SortOption<T>[]
  label?: string
  className?: string
  style?: React.CSSProperties
  variant?: "default" | "search"
  hasSearchQuery?: boolean
  onProClick?: () => void
}

export function AstryxSortDropdown<T extends string = string>({
  value,
  onChange,
  options: providedOptions,
  label = "Сортировка",
  className = "",
  style,
  variant = "default",
  hasSearchQuery = false,
  onProClick,
}: AstryxSortDropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const defaultVacancyOptions: SortOption<any>[] = [
    {
      value: "newest",
      label: "Сначала новые",
    },
    {
      value: "relevance",
      label: "По релевантности",
      sublabel: "Работает, когда в строке поиска есть текст",
      disabled: !hasSearchQuery,
    },
    {
      value: "salary_desc",
      label: "Сначала с высокой ЗП",
    },
    {
      value: "resume_match",
      label: "Под моё резюме",
      isPro: true,
    },
  ]

  const options = providedOptions || (defaultVacancyOptions as SortOption<T>[])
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

  const handleSelect = (option: SortOption<T>) => {
    if (option.disabled) return

    if (option.isPro) {
      setIsOpen(false)
      if (onProClick) {
        onProClick()
      } else {
        alert("Опция «Под моё резюме» доступна в Pro-версии с загруженным резюме.")
      }
      return
    }

    onChange(option.value)
    setIsOpen(false)
  }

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
        <div className="flex items-center gap-2 shrink-0">
          <ArrowUpDown
            className={`${isSearch ? "size-4 text-[#163300]" : "size-3.5 text-[#163300]/70"} shrink-0`}
          />
          <span className="font-semibold text-[#163300] whitespace-nowrap">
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
            isSearch ? "w-full min-w-[260px] sm:min-w-[300px]" : "w-64 sm:w-72"
          } bg-white rounded-2xl border border-black/[0.08] shadow-2xl shadow-black/10 p-2 z-50 animate-in fade-in-0 zoom-in-95 duration-150`}
        >
          <div className="px-3 py-1.5 text-[11px] font-bold text-[#868685] uppercase tracking-wider border-b border-black/[0.04] mb-1">
            {label}
          </div>
          <div className="flex flex-col gap-0.5" role="listbox">
            {options.map((option) => {
              const isSelected = option.value === value
              const isDisabled = Boolean(option.disabled)

              return (
                <button
                  key={option.value}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => handleSelect(option)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all ${
                    isDisabled
                      ? "opacity-45 cursor-not-allowed bg-transparent text-[#868685]"
                      : isSelected
                      ? "bg-[#163300] text-white font-semibold shadow-xs cursor-pointer"
                      : "text-[#163300] hover:bg-[#F2F5F4] font-medium cursor-pointer"
                  }`}
                  role="option"
                  aria-selected={isSelected}
                >
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    {option.isPro && (
                      <Crown className={`size-4 shrink-0 ${isSelected ? "text-[#9FE870]" : "text-amber-500"}`} />
                    )}
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs sm:text-sm font-medium truncate">
                        {option.label}
                      </span>
                      {option.sublabel && (
                        <span className={`text-[11px] leading-tight mt-0.5 ${isSelected ? "text-white/80" : "text-[#868685]"}`}>
                          {option.sublabel}
                        </span>
                      )}
                    </div>
                  </div>

                  {isSelected && (
                    <Check className="size-4 text-[#9FE870] shrink-0 stroke-[2.5]" />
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

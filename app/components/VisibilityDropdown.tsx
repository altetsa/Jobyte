"use client"

import React, { useState, useRef, useEffect } from "react"
import { ChevronDown, Eye, Check } from "lucide-react"

export interface VisibilitySettings {
  hideViewed: boolean
  hideInTracker: boolean
  dimViewed: boolean
}

export const DEFAULT_VISIBILITY_SETTINGS: VisibilitySettings = {
  hideViewed: false,
  hideInTracker: false,
  dimViewed: false,
}

interface VisibilityDropdownProps {
  settings: VisibilitySettings
  onChange: (settings: VisibilitySettings) => void
  className?: string
  style?: React.CSSProperties
}

export function VisibilityDropdown({
  settings,
  onChange,
  className = "",
  style,
}: VisibilityDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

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

  const toggleOption = (key: keyof VisibilitySettings) => {
    onChange({
      ...settings,
      [key]: !settings[key],
    })
  }

  const activeCount = [settings.hideViewed, settings.hideInTracker].filter(Boolean).length

  return (
    <div ref={dropdownRef} style={style} className={`relative inline-block text-left select-none ${className}`}>
      {/* Trigger button */}
      <button style={{ width: "max-content", minWidth: "190px" }}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full h-14 px-4 sm:px-5 rounded-2xl border flex items-center justify-between gap-2.5 text-sm transition-all duration-200 cursor-pointer shadow-xs ${
          isOpen
            ? "bg-white border-[#163300] ring-2 ring-[#163300]/15 text-[#163300]"
            : "bg-white border-black/[0.08] hover:border-[#163300]/30 hover:bg-[#FAF9F5] text-[#163300]"
        }`}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2 shrink-0">
          <Eye className="size-4 text-[#163300] shrink-0" />
          <span className="font-semibold text-[#163300] whitespace-nowrap">Что показывать</span>
          {activeCount > 0 && (
            <span className="size-5 rounded-full bg-[#163300] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
              {activeCount}
            </span>
          )}
        </div>
        <ChevronDown
          className={`size-4 text-[#163300]/70 transition-transform duration-200 shrink-0 ml-1 ${
            isOpen ? "rotate-180 text-[#163300]" : ""
          }`}
        />
      </button>

      {/* Popover content (Multi-select) */}
      {isOpen && (
        <div className="absolute right-0 sm:right-auto sm:left-0 top-full mt-2 w-72 sm:w-80 bg-white rounded-2xl border border-black/[0.08] shadow-2xl shadow-black/10 p-3.5 z-50 animate-in fade-in-0 zoom-in-95 duration-150">
          {/* Section: Скрыть из ленты */}
          <div className="flex flex-col gap-1.5 pb-3 border-b border-black/[0.06]">
            <span className="text-[11px] font-bold text-[#868685] uppercase tracking-wider px-1">
              Скрыть из ленты
            </span>

            {/* Checkbox 1: Просмотренные */}
            <label
              className="flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-[#F2F5F4] transition-colors cursor-pointer text-xs sm:text-sm text-[#163300] font-medium select-none"
              onClick={(e) => {
                e.preventDefault()
                toggleOption("hideViewed")
              }}
            >
              <span>Просмотренные</span>
              <div
                className={`size-5 rounded-md border flex items-center justify-center transition-all ${
                  settings.hideViewed
                    ? "bg-[#163300] border-[#163300] text-white shadow-xs"
                    : "bg-white border-black/[0.2] hover:border-[#163300]"
                }`}
              >
                {settings.hideViewed && <Check className="size-3.5 stroke-[2.5]" />}
              </div>
            </label>

            {/* Checkbox 2: Уже в трекере откликов */}
            <label
              className="flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-[#F2F5F4] transition-colors cursor-pointer text-xs sm:text-sm text-[#163300] font-medium select-none"
              onClick={(e) => {
                e.preventDefault()
                toggleOption("hideInTracker")
              }}
            >
              <span>Уже в трекере откликов</span>
              <div
                className={`size-5 rounded-md border flex items-center justify-center transition-all ${
                  settings.hideInTracker
                    ? "bg-[#163300] border-[#163300] text-white shadow-xs"
                    : "bg-white border-black/[0.2] hover:border-[#163300]"
                }`}
              >
                {settings.hideInTracker && <Check className="size-3.5 stroke-[2.5]" />}
              </div>
            </label>
          </div>

          {/* Section: Пометки */}
          <div className="flex flex-col gap-1.5 pt-3 pb-2.5">
            <span className="text-[11px] font-bold text-[#868685] uppercase tracking-wider px-1">
              Пометки
            </span>

            {/* Checkbox 3: Приглушать просмотренные */}
            <label
              className="flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-[#F2F5F4] transition-colors cursor-pointer text-xs sm:text-sm text-[#163300] font-medium select-none"
              onClick={(e) => {
                e.preventDefault()
                toggleOption("dimViewed")
              }}
            >
              <span>Приглушать просмотренные</span>
              <div
                className={`size-5 rounded-md border flex items-center justify-center transition-all ${
                  settings.dimViewed
                    ? "bg-[#163300] border-[#163300] text-white shadow-xs"
                    : "bg-white border-black/[0.2] hover:border-[#163300]"
                }`}
              >
                {settings.dimViewed && <Check className="size-3.5 stroke-[2.5]" />}
              </div>
            </label>
          </div>

          {/* LocalStorage persistence notice */}
          <div className="pt-2 border-t border-black/[0.04] px-1 text-[11px] text-[#868685] leading-tight">
            Выбор запомнится на этом устройстве
          </div>
        </div>
      )}
    </div>
  )
}

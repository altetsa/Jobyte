"use client"

import React from "react"
import { X, Globe } from "lucide-react"
import { COUNTRIES, getCountryFlag, type CountryCode } from "./countries"

interface SelectedCountriesChipsProps {
  selectedCountries: CountryCode[]
  onRemove: (code: CountryCode) => void
  onOpenModal: () => void
  maxVisible?: number
}

export function SelectedCountriesChips({
  selectedCountries,
  onRemove,
  onOpenModal,
  maxVisible = 3,
}: SelectedCountriesChipsProps) {
  if (selectedCountries.length === 0) {
    return (
      <button
        type="button"
        onClick={onOpenModal}
        className="inline-flex items-center gap-2 h-9 px-4 rounded-xl bg-white border border-black/[0.08] text-sm font-medium text-[#868685] hover:border-[#163300]/50 hover:bg-[#f6f8f6] hover:text-[#163300] transition-all cursor-pointer"
      >
        <Globe className="size-4" />
        <span>Страна</span>
      </button>
    )
  }

  const visible = selectedCountries.slice(0, maxVisible)
  const hiddenCount = selectedCountries.length - maxVisible

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {visible.map((code) => {
        const country = COUNTRIES.find((c) => c.code === code)
        return (
          <span
            key={code}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-[#163300] text-white text-sm font-medium"
          >
            <span className="flex items-center gap-1">
              {country?.flag}
              {country?.name}
            </span>
            <button
              type="button"
              onClick={() => onRemove(code)}
              className="size-5 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              aria-label={`Убрать ${country?.name}`}
            >
              <X className="size-3.5" />
            </button>
          </span>
        )
      })}
      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={onOpenModal}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-white border border-black/[0.08] text-sm font-medium text-[#868685] hover:border-[#163300]/50 hover:bg-[#f6f8f6] hover:text-[#163300] transition-all cursor-pointer"
        >
          <span>+{hiddenCount}</span>
        </button>
      )}
      {selectedCountries.length <= maxVisible && (
        <button
          type="button"
          onClick={onOpenModal}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-white border border-black/[0.08] text-sm font-medium text-[#868685] hover:border-[#163300]/50 hover:bg-[#f6f8f6] hover:text-[#163300] transition-all cursor-pointer"
        >
          <Globe className="size-4" />
          <span>+ Добавить</span>
        </button>
      )}
    </div>
  )
}
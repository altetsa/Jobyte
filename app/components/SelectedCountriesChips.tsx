"use client"

import React from "react"
import { X, Globe, Plus } from "lucide-react"
import { COUNTRIES, type CountryCode } from "./countries"
import { CountryFlag } from "./CountryFlag"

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
  const visible = selectedCountries.slice(0, maxVisible)
  const hiddenCount = selectedCountries.length - maxVisible

  return (
    <div className="min-h-9 flex flex-wrap items-center gap-1.5 w-full">
      {selectedCountries.length === 0 ? (
        <button
          type="button"
          onClick={onOpenModal}
          className="inline-flex items-center justify-center gap-2 h-9 px-3 rounded-lg bg-white border border-black/[0.12] text-xs font-medium text-[#163300] hover:border-[#163300]/50 hover:bg-[#f6f8f6] shadow-2xs transition-all cursor-pointer"
        >
          <Globe className="size-3.5 text-[#163300]/70" />
          <span>Выбрать страну</span>
        </button>
      ) : (
        <>
          {visible.map((code) => {
            const country = COUNTRIES.find((c) => c.code === code)
            return (
              <span
                key={code}
                className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg bg-[#163300] text-white text-xs font-medium shadow-xs shrink-0 max-w-full"
              >
                <CountryFlag
                  code={code}
                  fallbackEmoji={country?.flag}
                  className="w-4 h-3 rounded-[2px] shrink-0"
                />
                <span className="truncate max-w-[110px]">{country?.name}</span>
                <button
                  type="button"
                  onClick={() => onRemove(code)}
                  className="size-4 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-colors cursor-pointer ml-0.5 shrink-0"
                  aria-label={`Убрать ${country?.name}`}
                >
                  <X className="size-3" />
                </button>
              </span>
            )
          })}

          {hiddenCount > 0 && (
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center gap-1 h-9 px-2.5 rounded-lg bg-[#9fe870] text-[#163300] text-xs font-bold hover:brightness-105 transition-all cursor-pointer"
            >
              <span>+{hiddenCount}</span>
            </button>
          )}

          {selectedCountries.length <= maxVisible && (
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center gap-1 h-9 px-2.5 rounded-lg bg-white border border-black/[0.12] text-xs font-medium text-[#163300] hover:border-[#163300]/50 hover:bg-[#f6f8f6] transition-all cursor-pointer"
            >
              <Plus className="size-3 text-[#163300]" />
              <span>Добавить</span>
            </button>
          )}
        </>
      )}
    </div>
  )
}

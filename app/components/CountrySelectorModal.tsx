"use client"

import React, { useState, useEffect } from "react"
import { X, Check, Globe, Search } from "lucide-react"
import { COUNTRIES, type CountryCode } from "./countries"
import { CountryFlag } from "./CountryFlag"

interface CountrySelectorModalProps {
  isOpen: boolean
  onClose: () => void
  selectedCountries: CountryCode[]
  onSelect: (countries: CountryCode[]) => void
}

export function CountrySelectorModal({
  isOpen,
  onClose,
  selectedCountries,
  onSelect,
}: CountrySelectorModalProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [localSelection, setLocalSelection] = useState<CountryCode[]>(selectedCountries)

  useEffect(() => {
    setLocalSelection(selectedCountries)
  }, [selectedCountries])

  const filteredCountries = COUNTRIES.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const toggleCountry = (code: CountryCode) => {
    setLocalSelection((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    )
  }

  const handleApply = () => {
    onSelect(localSelection)
    onClose()
  }

  const handleClearAll = () => {
    setLocalSelection([])
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* Strict fixed dimensions modal: w-[440px] h-[540px] always, no layout shifts */}
      <div
        style={{ width: "440px", height: "540px", maxWidth: "calc(100vw - 2rem)", maxHeight: "calc(100vh - 2rem)" }}
        className="relative w-[440px] max-w-[calc(100vw-2rem)] h-[540px] max-h-[calc(100vh-2rem)] shrink-0 bg-white rounded-2xl border border-black/[0.08] shadow-[0_20px_50px_rgba(22,51,0,0.15)] overflow-hidden flex flex-col"
      >
        {/* Header (Fixed 64px) */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-black/[0.06] bg-white shrink-0">
          <div className="flex items-center gap-2">
            <Globe className="size-5 text-[#163300] shrink-0" />
            <h3 className="text-base font-bold text-[#163300]">Выбор стран</h3>
            {/* Always rendered container with opacity switch so layout never shifts */}
            <div className="w-6 h-6 flex items-center justify-center shrink-0">
              <span
                className={`size-5 rounded-full text-[11px] font-bold flex items-center justify-center transition-opacity duration-150 ${
                  localSelection.length > 0
                    ? "bg-[#9fe870] text-[#163300] opacity-100"
                    : "opacity-0"
                }`}
              >
                {localSelection.length}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="size-8 rounded-full flex items-center justify-center text-[#868685] hover:bg-black/5 hover:text-[#163300] transition-colors cursor-pointer shrink-0"
            aria-label="Закрыть"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Search (Fixed 56px) */}
        <div className="h-14 px-6 flex items-center border-b border-black/[0.06] bg-[#f8f7f1] shrink-0">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#868685] shrink-0" />
            <input
              type="text"
              placeholder="Поиск страны..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 pl-9 pr-4 text-sm rounded-xl bg-white border border-black/[0.12] focus:outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300] placeholder:text-[#868685] text-[#163300] transition-colors"
            />
          </div>
        </div>

        {/* Scrollable list of countries with reserved scrollbar space */}
        <div
          style={{ scrollbarGutter: "stable" }}
          className="flex-1 overflow-y-auto px-4 py-3 min-h-0 [scrollbar-width:thin] [scrollbar-color:#d5dbd7_transparent]"
        >
          {filteredCountries.length === 0 ? (
            <p className="text-center text-[#868685] py-8 text-sm">Страны не найдены</p>
          ) : (
            <ul className="space-y-1" role="listbox" aria-label="Список стран">
              {filteredCountries.map((country) => {
                const isSelected = localSelection.includes(country.code)
                return (
                  <li key={country.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => toggleCountry(country.code)}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#163300] text-white border-[#163300] shadow-xs font-medium"
                          : "bg-white text-[#163300] border-transparent hover:border-black/[0.04] hover:bg-[#f2f5f4]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <CountryFlag
                          code={country.code}
                          fallbackEmoji={country.flag}
                          className="w-5 h-3.5 rounded-[2px] shrink-0"
                        />
                        <span className="text-sm font-medium truncate">{country.name}</span>
                      </div>
                      {/* Fixed width slot for checkmark - always mounted to prevent reflow */}
                      <div className="size-5 flex items-center justify-center shrink-0">
                        <div
                          className={`size-5 rounded-full flex items-center justify-center transition-opacity duration-150 ${
                            isSelected ? "bg-[#9fe870] opacity-100" : "opacity-0"
                          }`}
                        >
                          <Check className="size-3 text-[#163300] stroke-[3]" aria-hidden="true" />
                        </div>
                      </div>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Footer Actions (Strict fixed 68px height, identical grid/flex structure) */}
        <div className="h-[68px] flex items-center justify-between gap-3 px-6 border-t border-black/[0.06] bg-[#f8f7f1] shrink-0">
          <div className="w-[120px] flex items-center shrink-0">
            <button
              type="button"
              onClick={handleClearAll}
              disabled={localSelection.length === 0}
              className={`py-2 px-3 text-sm font-medium transition-colors rounded-xl ${
                localSelection.length > 0
                  ? "text-[#868685] hover:text-[#163300] hover:bg-white cursor-pointer"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              Очистить все
            </button>
          </div>

          <div className="w-[180px] flex items-center justify-end shrink-0">
            <button
              type="button"
              onClick={handleApply}
              disabled={localSelection.length === 0}
              className={`w-full py-2.5 px-4 rounded-xl font-semibold text-sm transition-colors text-center ${
                localSelection.length > 0
                  ? "bg-[#163300] text-white hover:bg-[#1f4500] shadow-xs cursor-pointer"
                  : "bg-black/[0.08] text-[#868685] cursor-not-allowed"
              }`}
            >
              {localSelection.length > 0
                ? `Применить (${localSelection.length})`
                : "Выбрать страну"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

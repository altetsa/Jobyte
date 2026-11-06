"use client"

import React, { useState, useEffect } from "react"
import { X, Check, Globe, Search } from "lucide-react"
import { COUNTRIES, type CountryCode } from "./countries"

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
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md bg-white rounded-[20px] shadow-[0_12px_28px_0_rgba(0,0,0,0.2),0_2px_4px_0_rgba(0,0,0,0.1)] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DEE3E9]">
          <div className="flex items-center gap-2">
            <Globe className="size-5 text-[#0064E0]" />
            <h3 className="text-base font-medium text-[#1C2B33]">Выбор стран</h3>
            {localSelection.length > 0 && (
              <span className="size-5 rounded-full bg-[#0064E0] text-white text-[11px] font-bold flex items-center justify-center">
                {localSelection.length}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="size-8 rounded-full flex items-center justify-center text-[#65676B] hover:bg-[#F1F4F7] hover:text-[#1C2B33] transition-colors"
            aria-label="Закрыть"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="px-6 py-4 border-b border-[#DEE3E9]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#65676B]" />
            <input
              type="text"
              placeholder="Поиск страны..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 text-sm rounded-[8px] bg-white border border-[#CED0D4] focus:outline-none focus:border-[#0064E0] focus:ring-2 focus:ring-[#0064E0]/20 placeholder:text-[#65676B] text-[#1C2B33] transition-all"
            />
          </div>
        </div>

        <div className="max-h-[400px] overflow-y-auto px-4 py-2">
          {filteredCountries.length === 0 ? (
            <p className="text-center text-[#65676B] py-8 text-sm">Страны не найдены</p>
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
                      className={`w-full flex items-center justify-between gap-3 p-3 rounded-[12px] transition-all ${
                        isSelected
                          ? "bg-[#0064E0] text-white"
                          : "bg-white text-[#1C2B33] hover:bg-[#F1F4F7]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg" aria-hidden="true">
                          {country.flag}
                        </span>
                        <span className="font-medium text-sm">{country.name}</span>
                      </div>
                      {isSelected && (
                        <Check className="size-5 text-white shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-[#DEE3E9] bg-[#F7F8FA]">
          {localSelection.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="flex-1 py-2.5 px-4 text-sm font-medium text-[#65676B] hover:text-[#1C2B33] hover:bg-white transition-colors rounded-[100px]"
            >
              Очистить все
            </button>
          )}
          <button
            type="button"
            onClick={handleApply}
            disabled={localSelection.length === 0}
            className={`flex-1 py-2.5 px-4 rounded-[100px] font-medium text-sm transition-all ${
              localSelection.length > 0
                ? "bg-[#0064E0] text-white hover:bg-[#0143B5] hover:scale-[1.01] active:scale-[0.99] active:bg-[#004BB9]"
                : "bg-[#DEE3E9] text-[#8595A4] cursor-not-allowed"
            }`}
          >
            {localSelection.length > 0
              ? `Применить (${localSelection.length})`
              : "Выбрать страну"}
          </button>
        </div>
      </div>
    </div>
  )
}
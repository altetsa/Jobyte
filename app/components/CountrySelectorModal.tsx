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
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-black/[0.06]">
          <div className="flex items-center gap-2">
            <Globe className="size-5 text-[#163300]" />
            <h3 className="font-bold text-base text-[#163300]">Выбор стран</h3>
            {localSelection.length > 0 && (
              <span className="size-5 rounded-full bg-[#163300] text-white text-[11px] font-bold flex items-center justify-center">
                {localSelection.length}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="size-8 rounded-full flex items-center justify-center text-[#868685] hover:bg-black/5 hover:text-[#163300] transition-colors"
            aria-label="Закрыть"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="p-4 border-b border-black/[0.06]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#868685]" />
            <input
              type="text"
              placeholder="Поиск страны..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 text-sm rounded-xl bg-[#f2f5f4] border border-black/[0.06] focus:outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300] placeholder:text-[#868685]"
            />
          </div>
        </div>

        <div className="max-h-[400px] overflow-y-auto p-2">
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
                      className={`w-full flex items-center justify-between gap-3 p-3 rounded-xl transition-all ${
                        isSelected
                          ? "bg-[#163300] text-white"
                          : "bg-white text-[#163300] hover:bg-[#f6f8f6]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg" aria-hidden="true">
                          {country.flag}
                        </span>
                        <span className="font-medium text-sm">{country.name}</span>
                      </div>
                      {isSelected && (
                        <Check className="size-5 text-[#9fe870] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 p-4 border-t border-black/[0.06] bg-[#fafafa]">
          {localSelection.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="flex-1 py-2.5 px-4 text-sm font-medium text-[#868685] hover:text-[#163300] transition-colors"
            >
              Очистить все
            </button>
          )}
          <button
            type="button"
            onClick={handleApply}
            disabled={localSelection.length === selectedCountries.length && localSelection.length === 0}
            className={`flex-1 py-2.5 px-4 rounded-xl font-semibold text-sm transition-all ${
              localSelection.length > 0
                ? "bg-[#163300] text-white hover:bg-[#1a3d00]"
                : "bg-[#f2f5f4] text-[#868685] cursor-not-allowed"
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
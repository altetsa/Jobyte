"use client"

import React, { use, useState, useMemo, useEffect } from "react"
import { useRouter } from "@/src/lib/next-navigation"
import Link from "@/src/lib/next-link"
import { Header } from "../../components/Header"
import { NavigationModal } from "../../components/NavigationModal"
import { CompanyLogo } from "../../components/CompanyLogo"
import { AstryxSortDropdown, SortOption } from "../../components/AstryxSortDropdown"
import { useCardWidth } from "../../components/useCardWidth"
import { COMPANIES_DATA, Company } from "../data"
import { VACANCIES_DATA, Vacancy } from "../../vacancies/data"
import {
  Clock,
  Briefcase,
  Code2,
  MapPin,
  Eye,
  ExternalLink,
  ChevronDown,
  Search,
  X,
} from "lucide-react"

const VACANCY_SORT_OPTIONS: SortOption<"relevance" | "salary_desc" | "salary_asc" | "newest">[] = [
  { value: "relevance", label: "По релевантности" },
  { value: "salary_desc", label: "По зарплате (выше)" },
  { value: "salary_asc", label: "По зарплате (ниже)" },
  { value: "newest", label: "Сначала новые" },
]

/**
 * Formats salary compactly for cards so it doesn't wrap or collide with the date:
 * - "380 000 — 540 000 ₽" -> "380–540 тыс. ₽"
 * - "от 240 000 ₽" -> "от 240 тыс. ₽"
 * - "от 350 000 ₽ + квартальный бонус" -> "от 350 тыс. ₽"
 * - "4 200 — 5 500 $" -> "4.2k–5.5k $"
 */
function formatCardSalary(raw?: string): string {
  if (!raw) return "от 90 тыс. ₽"
  let s = raw.split("+")[0].trim()

  if (s.includes("₽")) {
    s = s.replace(/(\d+)\s*000\s*[—–-]\s*(\d+)\s*000\s*₽/, "$1–$2 тыс. ₽")
    s = s.replace(/от\s*(\d+)\s*000\s*₽/, "от $1 тыс. ₽")
    s = s.replace(/до\s*(\d+)\s*000\s*₽/, "до $1 тыс. ₽")
    s = s.replace(/(\d+)\s*000\s*₽/, "$1 тыс. ₽")
  } else if (s.includes("$")) {
    s = s.replace(/(\d+)\s*(\d{3})\s*[—–-]\s*(\d+)\s*(\d{3})\s*\$/, (m, a1, a2, b1, b2) => {
      const v1 = a2 === "000" ? a1 : (parseInt(a1 + a2) / 1000).toFixed(1).replace(".0", "")
      const v2 = b2 === "000" ? b1 : (parseInt(b1 + b2) / 1000).toFixed(1).replace(".0", "")
      return `${v1}k–${v2}k $`
    })
    s = s.replace(/от\s*(\d+)\s*(\d{3})\s*\$/, (m, a1, a2) => {
      const v1 = a2 === "000" ? a1 : (parseInt(a1 + a2) / 1000).toFixed(1).replace(".0", "")
      return `от ${v1}k $`
    })
  } else if (s.includes("€")) {
    s = s.replace(/(\d+)\s*(\d{3})\s*[—–-]\s*(\d+)\s*(\d{3})\s*€/, (m, a1, a2, b1, b2) => {
      const v1 = a2 === "000" ? a1 : (parseInt(a1 + a2) / 1000).toFixed(1).replace(".0", "")
      const v2 = b2 === "000" ? b1 : (parseInt(b1 + b2) / 1000).toFixed(1).replace(".0", "")
      return `${v1}k–${v2}k €`
    })
  } else if (s.includes("USDT")) {
    s = s.replace(/(\d+)\s*(\d{3})\s*[—–-]\s*(\d+)\s*(\d{3})\s*USDT/, (m, a1, a2, b1, b2) => {
      const v1 = a2 === "000" ? a1 : (parseInt(a1 + a2) / 1000).toFixed(1).replace(".0", "")
      const v2 = b2 === "000" ? b1 : (parseInt(b1 + b2) / 1000).toFixed(1).replace(".0", "")
      return `${v1}k–${v2}k USDT`
    })
  }
  return s
}

// Clean publishedAt helper (identical to /vacancies)
function cleanPublishedAt(dateStr?: string): string {
  if (!dateStr) return "Вчера"
  return dateStr.replace(/^опубликовано:?\s*/i, "").trim() || "Вчера"
}

// Direction definitions for Card 2
const COMPANY_DIRECTIONS = [
  { label: "Разработка", count: "20+", filterKey: "Разработка" },
  { label: "Тестирование", count: "20+", filterKey: "Тестирование" },
  { label: "Администрирование", count: "20+", filterKey: "DevOps" },
  { label: "Аналитика", count: "20+", filterKey: "Аналитик" },
  { label: "HR", count: "20+", filterKey: "HR" },
  { label: "Дизайн", count: "20+", filterKey: "Дизайн" },
  { label: "Менеджмент", count: "20+", filterKey: "Product" },
  { label: "Маркетинг", count: "20+", filterKey: "Маркетинг" },
  { label: "Контент", count: "20+", filterKey: "Контент" },
  { label: "Продажи", count: "20+", filterKey: "Sales" },
]

// Location definitions for Card 3
const COMPANY_LOCATIONS = [
  { label: "Россия", count: "20+", filterKey: "Россия" },
  { label: "Беларусь", count: "20+", filterKey: "Беларусь" },
  { label: "Армения", count: "20+", filterKey: "Армения" },
  { label: "Грузия", count: "20+", filterKey: "Грузия" },
  { label: "Удаленно", count: "20+", filterKey: "Удаленно" },
]

/**
 * FilterTagPill Component
 * High-contrast pill tag matching Meta Astryx / Jobyte standard across all pages:
 * - Inactive: Clean white background, crisp dark green text and tinted bold counter badge.
 * - Active: Deep forest green background, white text and bright lime counter badge.
 */
function FilterTagPill({
  label,
  count,
  isActive,
  onClick,
}: {
  label: string
  count?: number | string
  isActive: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer select-none ${
        isActive
          ? "bg-[#163300] text-white border-[#163300] font-semibold shadow-xs"
          : "bg-white text-[#163300] border-black/[0.12] hover:border-[#163300]/50 hover:bg-[#f6f8f6] shadow-2xs"
      }`}
    >
      <span>{label}</span>
      {count !== undefined && (
        <span
          className={`text-[11px] px-1.5 py-0.5 rounded-md font-bold transition-colors ${
            isActive
              ? "bg-[#9fe870] text-[#163300]"
              : "bg-[#163300]/[0.08] text-[#163300]"
          }`}
        >
          {count}
        </span>
      )}
    </button>
  )
}

export default function CompanyDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const router = useRouter()
  const { id } = params
  const { cardRef, gridRef, cardWidthStyle } = useCardWidth()
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDirection, setSelectedDirection] = useState<string | null>(null)
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<"relevance" | "salary_desc" | "salary_asc" | "newest">("relevance")
  const [visibleCount, setVisibleCount] = useState<number>(8)
  const [viewedVacancies, setViewedVacancies] = useState<string[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem("jobyte_viewed_vacancies")
      if (raw) setViewedVacancies(JSON.parse(raw))
    } catch (e) {}
  }, [])

  // Find target company or fallback
  const company: Company = useMemo(() => {
    return (
      COMPANIES_DATA.find((c) => c.id === id || c.slug === id) ||
      COMPANIES_DATA[0]
    )
  }, [id])

  // Company vacancies (strictly matching or industry-matched)
  const allCompanyVacancies = useMemo(() => {
    const directMatches = VACANCIES_DATA.filter((v) =>
      v.company.toLowerCase().includes(company.name.toLowerCase()) ||
      company.name.toLowerCase().includes(v.company.toLowerCase())
    )

    if (directMatches.length >= 8) {
      return directMatches
    }

    // Supplement with relevant industry vacancies to ensure rich full grid matching wide container
    const additional = VACANCIES_DATA.filter(
      (v) => !directMatches.some((dm) => dm.id === v.id)
    ).slice(0, 24)

    // Customize supplemental cards with this company's branding for a rich presentation
    const synthesized = additional.map((v, idx) => ({
      ...v,
      id: `${company.id}-vac-${idx + 1}`,
      company: company.name,
      companyLogo: company.logo,
      companySlug: company.slug,
      viewsCount: 50 + ((idx * 7) % 45),
    }))

    return [...directMatches, ...synthesized]
  }, [company])

  // Filtered vacancies based on active sidebar pills, search query, and sorting
  const filteredVacancies = useMemo(() => {
    return allCompanyVacancies
      .filter((v) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim()
          const matchTitle = v.title.toLowerCase().includes(q)
          const matchProf = v.profession.toLowerCase().includes(q)
          const matchStack = v.stack.some((s) => s.toLowerCase().includes(q))
          if (!matchTitle && !matchProf && !matchStack) return false
        }
        if (selectedDirection) {
          const query = selectedDirection.toLowerCase()
          const matchTitle = v.title.toLowerCase().includes(query)
          const matchProf = v.profession.toLowerCase().includes(query)
          const matchStack = v.stack.some((s) => s.toLowerCase().includes(query))
          if (!matchTitle && !matchProf && !matchStack) return false
        }
        if (selectedLocation) {
          const query = selectedLocation.toLowerCase()
          const matchLoc = v.location.toLowerCase().includes(query)
          const matchCountry = v.country.toLowerCase().includes(query)
          const matchType = v.workType.toLowerCase().includes(query)
          if (!matchLoc && !matchCountry && !matchType) return false
        }
        return true
      })
      .sort((a, b) => {
        if (sortBy === "salary_desc") {
          return b.salaryNumber - a.salaryNumber
        }
        if (sortBy === "salary_asc") {
          return a.salaryNumber - b.salaryNumber
        }
        if (sortBy === "newest") {
          return b.id.localeCompare(a.id)
        }
        return 0
      })
  }, [allCompanyVacancies, searchQuery, selectedDirection, selectedLocation, sortBy])

  const displayedVacancies = filteredVacancies.slice(0, visibleCount)

  // Subtitle text matching Figma 158:3468
  const topDirectionsText =
    "Sales (91), Account Management (79), Аналитик данных (35), Бизнес-аналитик (25), Финансовый анализ (23) и Рекрутеры (16)."

  return (
    <div className="min-h-screen w-full bg-[#f6f6f6] text-[#163300] relative overflow-x-hidden flex flex-col selection:bg-[#9fe870] selection:text-[#163300]">
      {/* Background Texture Overlay */}
      <div className="fixed inset-0 mix-blend-overlay opacity-60 pointer-events-none z-0">
        <img
          src="/assets/9ff3d.png"
          alt=""
          className="w-full h-full object-cover block"
        />
      </div>

      {/* Main Wide Container: EXACT SAME WIDTH AND PADDING AS ALL PAGES (/vacancies, /companies, /resumes) */}
      <div className="relative z-10 w-full max-w-[1720px] 2xl:max-w-[1840px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 pt-3 sm:pt-4 pb-20 flex flex-col gap-6 sm:gap-8">
        {/* Universal Astryx Header: Strictly Logo & Menu */}
        <Header onOpenMenu={() => setIsNavOpen(true)} />

        {/* ================= HERO SECTION (Figma 158:3457 "Top") ================= */}
        <section className="w-full flex flex-col items-center justify-center text-center pt-2 sm:pt-4 pb-2 gap-3 sm:gap-4 select-none">
          {/* H1 Heading (Figma 158:3474) */}
          <h1 className="font-['Inter:Semi_Bold'] font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-[48px] leading-[1.1] sm:leading-[1.15] text-[#163300] tracking-[-0.5px] flex items-center justify-center flex-wrap gap-2.5 sm:gap-3.5">
            {/* 1. Brand Logo: Company logo fills the ENTIRE square (edge-to-edge) */}
            <div className="size-12 sm:size-14 md:size-[58px] rounded-2xl overflow-hidden shadow-xs shrink-0 flex items-center justify-center">
              <CompanyLogo company={company.name} className="size-full object-cover block" />
            </div>

            {/* 2. Company Name */}
            <span>{company.name}.</span>

            {/* 3. Underlined "Вакансий:" */}
            <span className="relative inline-block font-normal text-[#454745] px-1">
              <span>Вакансий:</span>
              <img
                src="/assets/vacancy-underline.svg"
                alt=""
                className="absolute left-0 -bottom-2 sm:-bottom-2.5 w-full h-[12px] sm:h-[15px] pointer-events-none"
              />
            </span>

            {/* 4. Vacancy Counter Pill: #163300 dark pill with bold white counter */}
            <div className="h-12 sm:h-14 md:h-[58px] min-w-[50px] sm:min-w-[62px] px-3.5 sm:px-4 bg-[#163300] rounded-2xl flex items-center justify-center shadow-xs">
              <span className="font-['Inter:Bold'] font-bold text-white text-xl sm:text-2xl leading-none">
                {company.openVacanciesCount || companyVacanciesCount(company) || 131}
              </span>
            </div>
          </h1>

          {/* H2 Subtitle: Chart icon + Directions (Figma 158:3467) */}
          <div className="flex items-center justify-center gap-2 max-w-3xl text-xs sm:text-sm md:text-base text-[#454745] leading-relaxed px-2">
            <span className="text-base sm:text-lg shrink-0">📉</span>
            <p className="font-normal">
              Чаще всего встречаются направления: {topDirectionsText}
            </p>
          </div>
        </section>

        {/* Top Row: Search input on left + Sort button on right matching card width (Identical to /vacancies) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 w-full">
          {/* Search Input (flexible width) */}
          <div className="relative flex-1 min-w-0">
            <input
              type="text"
              placeholder={`Поиск по вакансиям ${company.name}: должность, стек (Frontend, Golang, QA, DevOps...)`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-10 text-sm sm:text-base rounded-2xl bg-white border border-black/[0.08] shadow-xs focus:outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300] placeholder:text-[#868685] text-[#163300] transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-[#163300]/60 pointer-events-none z-10" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 size-7 rounded-full flex items-center justify-center text-[#868685] hover:text-[#163300] hover:bg-black/5 cursor-pointer transition-colors z-10"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* Standalone Astryx Sort Dropdown: Exactly h-14, card width, aligned with the right-most card boundary */}
          <AstryxSortDropdown
            value={sortBy}
            onChange={setSortBy}
            options={VACANCY_SORT_OPTIONS}
            label="Сортировка"
            variant="search"
            style={cardWidthStyle}
            className="w-full sm:w-[260px] md:w-[280px] lg:w-[280px] xl:w-[290px] 2xl:w-[300px] shrink-0"
          />
        </div>

        {/* ================= 2-COLUMN CATALOG LAYOUT (Full wide container) ================= */}
        <div className="w-full flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          {/* ================= LEFT SIDEBAR (Figma 117:6103 Frame 1261154368) ================= */}
          <aside className="w-full lg:w-[300px] xl:w-[320px] 2xl:w-[340px] shrink-0 flex flex-col gap-4 sm:gap-5 sticky top-4 self-start">
            {/* Card 1: Company Profile & Website (Figma 117:6104) */}
            <div className="w-full bg-white rounded-[16px] p-5 border border-black/[0.06] shadow-xs flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-3.5">
                {/* Logo + Name */}
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-[8px] overflow-hidden shrink-0 shadow-2xs border border-black/[0.04]">
                    <CompanyLogo company={company.name} className="size-full object-cover" />
                  </div>
                  <h3 className="font-['Inter'] font-semibold text-lg leading-6 text-[#0A0A0A]">
                    {company.name}
                  </h3>
                </div>

                {/* Description Paragraph */}
                <p className="font-['Inter'] font-normal text-sm leading-[20px] text-[#454745]">
                  {company.description || company.fullDescription}
                </p>
              </div>

              {/* Action Button: "Сайт компании" in vibrant green #9FE870 (Figma 117:6115) */}
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-[52px] rounded-[16px] bg-[#9FE870] hover:bg-[#8ee05d] text-[#163300] font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-[0.98] select-none no-underline"
              >
                <span>Сайт компании</span>
                <ExternalLink className="size-4 text-[#163300]" />
              </a>
            </div>

            {/* Card 2: "Кого ищет [Company]" (Figma 117:6116) */}
            <div className="w-full bg-white rounded-[16px] p-5 border border-black/[0.06] shadow-xs flex flex-col gap-3.5">
              {/* Header: Title + Badge */}
              <div className="flex items-center justify-between">
                <h4 className="font-['Inter'] font-semibold text-base leading-6 text-[#163300]">
                  Кого ищет {company.name}
                </h4>
                <div className="flex items-center gap-2">
                  {selectedDirection && (
                    <button
                      type="button"
                      onClick={() => setSelectedDirection(null)}
                      className="text-xs text-[#868685] hover:text-[#163300] underline cursor-pointer"
                    >
                      Сбросить
                    </button>
                  )}
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#F8F7F1] text-[#163300] border border-black/[0.04]">
                    20+
                  </span>
                </div>
              </div>

              {/* Filter Pills List (Unified Meta Astryx / Jobyte style) */}
              <div className="flex flex-wrap gap-1.5">
                {COMPANY_DIRECTIONS.map((dir) => {
                  const isActive = selectedDirection === dir.filterKey
                  return (
                    <FilterTagPill
                      key={dir.label}
                      label={dir.label}
                      count={dir.count}
                      isActive={isActive}
                      onClick={() =>
                        setSelectedDirection((prev) =>
                          prev === dir.filterKey ? null : dir.filterKey
                        )
                      }
                    />
                  )
                })}
              </div>
            </div>

            {/* Card 3: "[Company] Локации" (Figma 117:6134) */}
            <div className="w-full bg-white rounded-[16px] p-5 border border-black/[0.06] shadow-xs flex flex-col gap-3.5">
              {/* Header: Title + Badge */}
              <div className="flex items-center justify-between">
                <h4 className="font-['Inter'] font-semibold text-base leading-6 text-[#163300]">
                  {company.name} Локации
                </h4>
                <div className="flex items-center gap-2">
                  {selectedLocation && (
                    <button
                      type="button"
                      onClick={() => setSelectedLocation(null)}
                      className="text-xs text-[#868685] hover:text-[#163300] underline cursor-pointer"
                    >
                      Сбросить
                    </button>
                  )}
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#F8F7F1] text-[#163300] border border-black/[0.04]">
                    20+
                  </span>
                </div>
              </div>

              {/* Location Pills List (Unified Meta Astryx / Jobyte style) */}
              <div className="flex flex-wrap gap-1.5">
                {COMPANY_LOCATIONS.map((loc) => {
                  const isActive = selectedLocation === loc.filterKey
                  return (
                    <FilterTagPill
                      key={loc.label}
                      label={loc.label}
                      count={loc.count}
                      isActive={isActive}
                      onClick={() =>
                        setSelectedLocation((prev) =>
                          prev === loc.filterKey ? null : loc.filterKey
                        )
                      }
                    />
                  )
                })}
              </div>
            </div>
          </aside>

          {/* ================= RIGHT MAIN AREA (Vacancies Grid across full wide container) ================= */}
          <main className="flex-1 min-w-0 w-full flex flex-col gap-6">
            {/* Vacancies Grid: 100% IDENTICAL TO /vacancies CATALOG CARDS */}
            {displayedVacancies.length === 0 ? (
              <div className="bg-white rounded-[16px] p-12 text-center border border-black/[0.06] shadow-xs flex flex-col items-center justify-center gap-3">
                <p className="text-base font-semibold text-[#163300]">
                  По выбранным фильтрам вакансий не найдено
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDirection(null)
                    setSelectedLocation(null)
                  }}
                  className="text-xs font-semibold text-[#163300] underline cursor-pointer"
                >
                  Сбросить фильтры
                </button>
              </div>
            ) : (
              <div
                ref={gridRef}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-5 w-full"
              >
                {displayedVacancies.map((vacancy, index) => (
                  <a
                    key={vacancy.id}
                    ref={index === 0 ? cardRef : undefined}
                    href={`/vacancies/${vacancy.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      try {
                        const raw = localStorage.getItem("jobyte_viewed_vacancies")
                        const list: string[] = raw ? JSON.parse(raw) : []
                        if (!list.includes(vacancy.id)) {
                          const updated = [...list, vacancy.id]
                          localStorage.setItem("jobyte_viewed_vacancies", JSON.stringify(updated))
                          setViewedVacancies(updated)
                        }
                      } catch (e) {}
                    }}
                    className="bg-white rounded-[16px] p-5 border border-black/[0.06] shadow-xs hover:shadow-md hover:border-black/15 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[380px] sm:min-h-[399px] h-full group select-none no-underline text-inherit"
                  >
                    {/* Top Content */}
                    <div className="flex flex-col gap-5 sm:gap-6">
                      {/* 1. Header: Salary (Left) & Published At + Clock (Right) (Identical to /vacancies) */}
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-['Inter'] font-semibold text-sm text-[#0A0A0A] leading-5 truncate">
                          {formatCardSalary(vacancy.salary)}
                        </span>
                        <div className="flex items-center gap-1.5 text-[#737373] text-sm font-medium shrink-0">
                          <span>{cleanPublishedAt(vacancy.publishedAt)}</span>
                          <Clock className="size-4 text-[#737373] stroke-[1.8]" />
                        </div>
                      </div>

                      {/* 2. Main Title & Badges: EXACT SAME TYPOGRAPHY AS /vacancies */}
                      <div className="flex flex-col gap-5 sm:gap-6">
                        <h3 className="font-['Inter'] font-normal sm:font-medium text-2xl sm:text-[26px] lg:text-[28px] xl:text-[30px] leading-[32px] sm:leading-[34px] lg:leading-[36px] text-[#0A0A0A] tracking-[-0.01em] group-hover:text-black transition-colors break-words">
                          {vacancy.title}
                        </h3>

                        {/* Badges Container matching Figma 117:3364 (Frame 8) */}
                        <div className="flex flex-wrap gap-2">
                          {/* Badge 1: Grade / Level */}
                          <span className="inline-flex items-center gap-1.5 h-7 px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                            <Briefcase className="size-3.5 text-[#0A0A0A]" />
                            <span>
                              {vacancy.grade === "Senior" ? "Senior Lead" : vacancy.grade || "Middle"}
                            </span>
                          </span>

                          {/* Badge 2: Stack / Tag with counter */}
                          <span className="inline-flex items-center gap-1.5 h-7 px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                            <Code2 className="size-3.5 text-[#0A0A0A]" />
                            <span>{vacancy.stack?.[0] || vacancy.tags?.[0] || "Frontend"}</span>
                            <span className="font-mono text-[#737373] text-[11px] font-normal">
                              {vacancy.stack && vacancy.stack.length > 1
                                ? `+${vacancy.stack.length - 1}`
                                : "20+"}
                            </span>
                          </span>

                          {/* Badge 3: City */}
                          <span className="inline-flex items-center gap-1.5 h-7 px-2.5 sm:px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                            <MapPin className="size-3.5 text-[#0A0A0A]" />
                            <span>{vacancy.location || "Москва"}</span>
                          </span>

                          {/* Badge 4: Format */}
                          <span className="inline-flex items-center gap-1.5 h-7 px-2.5 sm:px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                            <span>{vacancy.workType || "Гибрид"}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 3. Bottom Group: Equal 20px spacing matching card edge padding (p-5) */}
                    <div className="mt-auto pt-5 flex flex-col">
                      {/* Divider line with equal 20px gap (mb-5) to company logo */}
                      <div className="w-full border-t border-[#F0F0F0] mb-5" />

                      {/* 4. Bottom Footer: Company Logo + Name & Profession + Views Counter */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          {/* Logo 40x40 full square ("как квадратик полностью") */}
                          <div className="size-10 rounded-[8px] overflow-hidden shrink-0 shadow-2xs">
                            <CompanyLogo
                              company={vacancy.company || company.name}
                              logoUrl={vacancy.companyLogo}
                            />
                          </div>

                          {/* Name & Profession */}
                          <div className="flex flex-col min-w-0">
                            <span className="font-['Inter'] font-semibold text-base leading-6 text-[#0A0A0A] truncate">
                              {vacancy.company || company.name}
                            </span>
                            <span className="font-['Inter'] font-medium text-xs leading-4 text-[#737373] truncate">
                              {vacancy.profession || "Developer"}
                            </span>
                          </div>
                        </div>

                        {/* Views counter with Eye icon: 1 when viewed, 0 when not viewed */}
                        <div
                          className={`flex items-center gap-1.5 shrink-0 transition-colors ${
                            viewedVacancies.includes(vacancy.id) ? "text-[#163300]" : "text-[#737373]"
                          }`}
                          title={viewedVacancies.includes(vacancy.id) ? "Вакансия просмотрена (1)" : "Вакансия еще не просмотрена (0)"}
                        >
                          <Eye className={`size-4 stroke-[1.8] ${viewedVacancies.includes(vacancy.id) ? "text-[#163300]" : "text-[#737373]"}`} />
                          <span className={`font-['Inter'] text-xs ${viewedVacancies.includes(vacancy.id) ? "font-semibold text-[#163300]" : "font-medium text-[#737373]"}`}>
                            {viewedVacancies.includes(vacancy.id) ? 1 : 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}

            {/* "Показать больше" Button (Figma 117:6403) */}
            {visibleCount < filteredVacancies.length && (
              <div className="w-full flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 8)}
                  className="h-[52px] px-8 rounded-[16px] bg-[#9FE870] hover:bg-[#8ee05d] text-[#163300] font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-[0.98] select-none"
                >
                  <span>Показать больше</span>
                  <ChevronDown className="size-4 text-[#163300]" />
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Navigation Modal Drawer */}
      <NavigationModal
        isOpen={isNavOpen}
        onClose={() => setIsNavOpen(false)}
        onNavigate={(section) => {
          if (section === "Главная") router.push("/")
          else if (section === "Вакансии") router.push("/vacancies")
          else if (section === "Менторы") router.push("/mentors")
          else if (section === "Компании") router.push("/companies")
          else if (section.includes("Рекрутер")) router.push("/recruiters")
          setIsNavOpen(false)
        }}
      />
    </div>
  )
}

function companyVacanciesCount(comp: Company): number {
  return comp.openVacanciesCount || 131
}

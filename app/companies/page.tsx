"use client"

import React, { useState, useMemo } from "react"
import { useRouter } from "@/src/lib/next-navigation"
import Link from "@/src/lib/next-link"
import { Header } from "../components/Header"
import { NavigationModal } from "../components/NavigationModal"
import { AstryxSortDropdown, SortOption } from "../components/AstryxSortDropdown"
import { useCardWidth } from "../components/useCardWidth"
import { CompanyLogo } from "../components/CompanyLogo"
import { COMPANIES_DATA, Company } from "./data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Search,
  Star,
  ShieldCheck,
  Check,
  Filter,
  X,
  ChevronRight,
  SlidersHorizontal,
  RotateCcw,
  Building2,
  MapPin,
  Briefcase,
  Users,
  ExternalLink,
} from "lucide-react"

const COMPANY_SORT_OPTIONS: SortOption<"vacancies" | "rating" | "reviews">[] = [
  { value: "vacancies", label: "По вакансиям (больше)" },
  { value: "rating", label: "По рейтингу" },
  { value: "reviews", label: "По отзывам" },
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

export default function CompaniesPage() {
  const router = useRouter()
  const { cardRef, gridRef, cardWidthStyle } = useCardWidth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all")
  const [selectedSize, setSelectedSize] = useState<string>("all")
  const [selectedFormat, setSelectedFormat] = useState<string>("all")
  const [onlyAccredited, setOnlyAccredited] = useState<boolean>(false)
  const [sortBy, setSortBy] = useState<"vacancies" | "rating" | "reviews">("vacancies")
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)
  const [isNavOpen, setIsNavOpen] = useState(false)

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedIndustry !== "all" ||
    selectedSize !== "all" ||
    selectedFormat !== "all" ||
    onlyAccredited

  const handleResetFilters = () => {
    setSearchQuery("")
    setSelectedIndustry("all")
    setSelectedSize("all")
    setSelectedFormat("all")
    setOnlyAccredited(false)
    setSortBy("vacancies")
  }

  // Filter & Sort Logic
  const filteredCompanies = useMemo(() => {
    return COMPANIES_DATA.filter((comp) => {
      // Industry
      if (selectedIndustry !== "all" && comp.industryCategory !== selectedIndustry) {
        return false
      }
      // Size
      if (selectedSize !== "all" && comp.size !== selectedSize) {
        return false
      }
      // Format
      if (selectedFormat !== "all" && comp.format !== selectedFormat) {
        return false
      }
      // Accredited
      if (onlyAccredited && !comp.isAccredited) {
        return false
      }
      // Search
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase()
        const matchName = comp.name.toLowerCase().includes(q)
        const matchInd = comp.industry.toLowerCase().includes(q)
        const matchLoc = comp.location.toLowerCase().includes(q)
        const matchStack = comp.stack.some((s) => s.toLowerCase().includes(q))
        if (!matchName && !matchInd && !matchLoc && !matchStack) return false
      }
      return true
    }).sort((a, b) => {
      if (sortBy === "vacancies") return b.openVacanciesCount - a.openVacanciesCount
      if (sortBy === "rating") return b.rating - a.rating
      if (sortBy === "reviews") return b.reviewsCount - a.reviewsCount
      return 0
    })
  }, [selectedIndustry, selectedSize, selectedFormat, onlyAccredited, searchQuery, sortBy])

  // Count helpers
  const countByIndustry = (ind: string) => {
    if (ind === "all") return COMPANIES_DATA.length
    return COMPANIES_DATA.filter((c) => c.industryCategory === ind).length
  }
  const countBySize = (sz: string) => {
    if (sz === "all") return COMPANIES_DATA.length
    return COMPANIES_DATA.filter((c) => c.size === sz).length
  }

  return (
    <div className="min-h-screen w-full bg-[#f6f6f6] text-[#163300] relative overflow-x-hidden flex flex-col selection:bg-[#9fe870] selection:text-[#163300]">
      {/* Background Texture */}
      <div className="fixed inset-0 mix-blend-overlay opacity-60 pointer-events-none z-0">
        <img
          src="/assets/9ff3d.png"
          alt=""
          className="w-full h-full object-cover block"
        />
      </div>

      {/* Main Wide Container */}
      <div className="relative z-10 w-full max-w-[1720px] 2xl:max-w-[1840px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 pt-3 sm:pt-4 pb-20 flex flex-col gap-6 sm:gap-8">
        {/* Universal Header (strictly Logo & Menu) */}
        <Header onOpenMenu={() => setIsNavOpen(true)} />

        {/* ================= HERO SECTION (Strictly matching Figma 323:5455) ================= */}
        <section className="w-full flex flex-col items-center justify-center text-center pt-2 sm:pt-4 pb-2 gap-2.5 sm:gap-3.5 select-none">
          {/* H1 Heading */}
          <h1 className="font-['Inter:Semi_Bold'] font-semibold text-2xl sm:text-4xl md:text-5xl lg:text-[48px] leading-[1.15] text-[#163300] tracking-[-0.5px] flex items-center justify-center flex-wrap gap-x-3 sm:gap-x-4 gap-y-2">
            <span>Вакансии</span>

            {/* "Компаний" with hand-drawn lime curve underline (Figma 155:3368 / 155:3369) */}
            <span className="relative inline-block px-1 text-[#454745]">
              <span>Компаний.</span>
              <img
                src="/assets/company-underline.svg"
                alt=""
                className="absolute -bottom-1.5 sm:-bottom-2.5 left-0 w-full h-auto pointer-events-none"
              />
            </span>

            {/* Offer Cursor Card Sticker (Figma 158:3441 / 158:3435) */}
            <span className="inline-block relative -top-1 sm:-top-2 -ml-1 sm:ml-0.5 hover:scale-110 transition-transform">
              <img
                src="/assets/company-offer-badge.svg"
                alt="offer"
                className="w-11 sm:w-14 md:w-16 h-auto object-contain block drop-shadow-sm"
              />
            </span>
          </h1>

          {/* Subtitle */}
          <p className="font-['Inter:Regular'] font-normal text-xs sm:text-sm md:text-base text-[#868685] max-w-2xl mx-auto leading-relaxed">
            Каталог IT-компаний Jobyte помогает быстро перейти от работодателя к открытым вакансиям и сравнить, где сейчас идет найм
          </p>
        </section>

        {/* Top Row: Search input on left + Sort button on right matching card width */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 w-full">
          {/* Search Input */}
          <div className="relative flex-1 min-w-0">
            <input
              type="text"
              placeholder="Поиск IT-компаний: стек, индустрия, локация (Яндекс, Т-Банк, Ozon, FinTech, E-com...)"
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

          {/* Mobile Filter Button */}
          <Button
            variant="outline"
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden h-14 px-5 rounded-2xl bg-white border border-black/[0.08] shadow-xs gap-2 text-sm font-semibold text-[#163300] shrink-0 hover:bg-[#FAF9F5]"
          >
            <SlidersHorizontal className="size-4" />
            <span>Фильтры</span>
            {hasActiveFilters && (
              <span className="size-5 rounded-full bg-[#163300] text-white text-[11px] flex items-center justify-center font-bold">
                !
              </span>
            )}
          </Button>

          {/* Standalone Astryx Sort Dropdown: Exactly h-14, card width, aligned with the right-most card boundary */}
          <AstryxSortDropdown
            value={sortBy}
            onChange={setSortBy}
            options={COMPANY_SORT_OPTIONS}
            label="Сортировка"
            variant="search"
            style={cardWidthStyle}
            className="w-full sm:w-[260px] md:w-[280px] lg:w-[280px] xl:w-[290px] 2xl:w-[300px] shrink-0"
          />
        </div>

        {/* ================= 2-COLUMN LAYOUT: FILTERS ON THE LEFT ================= */}
        <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8 w-full">
          {/* Desktop Left Sidebar: Filters */}
          <aside className="hidden lg:flex w-[280px] xl:w-[300px] 2xl:w-[320px] shrink-0 flex-col gap-5 bg-white rounded-2xl p-5 border border-black/[0.08] shadow-xs sticky top-4 z-20 self-start">
            <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="size-4 text-[#163300]" />
                <span className="font-bold text-sm tracking-tight text-[#163300]">
                  Фильтры компаний
                </span>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-xs font-medium text-[#868685] hover:text-[#163300] flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <RotateCcw className="size-3" />
                  <span>Сбросить</span>
                </button>
              )}
            </div>

            {/* 1. Индустрия */}
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-bold text-[#163300]">Индустрия</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: "all", label: "Все сферы" },
                  { id: "bigtech", label: "BigTech экосистемы" },
                  { id: "fintech", label: "FinTech & Банкинг" },
                  { id: "ecom", label: "E-Commerce" },
                  { id: "saas", label: "SaaS & Cloud" },
                ].map((item) => (
                  <FilterTagPill
                    key={item.id}
                    label={item.label}
                    count={countByIndustry(item.id)}
                    isActive={selectedIndustry === item.id}
                    onClick={() => setSelectedIndustry(item.id)}
                  />
                ))}
              </div>
            </div>

            {/* 2. Размер компании */}
            <div className="flex flex-col gap-2.5 pt-3 border-t border-black/[0.06]">
              <span className="text-xs font-bold text-[#163300]">Размер компании</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: "all", label: "Все" },
                  { id: "medium", label: "1 000+ чел." },
                  { id: "corp", label: "5 000+ чел." },
                  { id: "bigtech", label: "10 000+ чел." },
                ].map((item) => (
                  <FilterTagPill
                    key={item.id}
                    label={item.label}
                    count={countBySize(item.id)}
                    isActive={selectedSize === item.id}
                    onClick={() => setSelectedSize(item.id)}
                  />
                ))}
              </div>
            </div>

            {/* 3. Формат работы */}
            <div className="flex flex-col gap-2.5 pt-3 border-t border-black/[0.06]">
              <span className="text-xs font-bold text-[#163300]">Формат работы</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: "all", label: "Любой" },
                  { id: "remote", label: "Удаленно" },
                  { id: "hybrid", label: "Гибрид" },
                  { id: "relocation", label: "Релокация" },
                  { id: "office", label: "Офис" },
                ].map((item) => (
                  <FilterTagPill
                    key={item.id}
                    label={item.label}
                    isActive={selectedFormat === item.id}
                    onClick={() => setSelectedFormat(item.id)}
                  />
                ))}
              </div>
            </div>

            {/* 4. Аккредитация */}
            <div className="pt-3 border-t border-black/[0.06]">
              <label
                onClick={() => setOnlyAccredited(!onlyAccredited)}
                className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-[#163300] select-none"
              >
                <div
                  className={`size-4 rounded-md flex items-center justify-center border transition-all ${
                    onlyAccredited
                      ? "bg-[#163300] border-[#163300] text-white"
                      : "bg-white border-black/[0.2]"
                  }`}
                >
                  {onlyAccredited && <Check className="size-3" />}
                </div>
                <span>Только аккредитованные IT-компании</span>
              </label>
            </div>
          </aside>

          {/* ================= RIGHT MAIN AREA: COMPANIES GRID (STRICTLY 4 IN A ROW) ================= */}
          <main className="flex-1 min-w-0 w-full flex flex-col gap-4">
            <div
              ref={gridRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4"
            >
              {filteredCompanies.map((company, index) => (
                <div
                  key={company.id}
                  ref={index === 0 ? cardRef : undefined}
                  onClick={() => router.push(`/companies/${company.id}`)}
                  className="bg-white rounded-3xl p-5 border border-black/[0.08] shadow-xs hover:shadow-md hover:border-[#163300]/30 transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer group"
                >
                  {/* Top: Logo & Name */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="size-14 rounded-2xl overflow-hidden shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
                        <CompanyLogo company={company.name} />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <h3 className="font-bold text-base text-[#163300] truncate group-hover:underline">
                          {company.name}
                        </h3>
                        <span className="text-xs text-[#868685] truncate">
                          {company.sizeLabel}
                        </span>
                        {company.isAccredited && (
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-md inline-block w-fit mt-0.5">
                            IT-аккредитация
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 bg-[#163300]/[0.06] px-2 py-1 rounded-xl shrink-0">
                      <Star className="size-3.5 fill-[#163300] text-[#163300]" />
                      <span className="text-xs font-bold text-[#163300]">
                        {company.rating}
                      </span>
                    </div>
                  </div>

                  {/* Middle: Description & Stack */}
                  <div className="flex flex-col gap-2.5">
                    <p className="text-xs text-[#163300]/80 line-clamp-2 leading-relaxed">
                      {company.description}
                    </p>

                    <div className="flex items-center gap-1.5 text-xs text-[#868685]">
                      <MapPin className="size-3.5 shrink-0 text-[#163300]/60" />
                      <span className="truncate">{company.location}</span>
                    </div>

                    {/* Stack tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {company.stack.slice(0, 3).map((stk, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] bg-black/[0.04] text-[#163300] px-2 py-0.5 rounded-lg font-medium"
                        >
                          {stk}
                        </span>
                      ))}
                      {company.stack.length > 3 && (
                        <span className="text-[11px] text-[#868685] px-1 py-0.5 font-medium">
                          +{company.stack.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Bottom: Vacancies count & Button */}
                  <div className="flex items-center justify-between pt-3 border-t border-black/[0.06] mt-auto">
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-bold text-[#163300]">
                        {company.openVacanciesCount} вакансий
                      </span>
                    </div>

                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        router.push(`/companies/${company.id}`)
                      }}
                      className="bg-[#163300] hover:bg-[#163300]/90 text-white rounded-xl text-xs font-semibold px-3.5 h-8 gap-1.5 shadow-2xs group-hover:scale-[1.02] transition-transform"
                    >
                      <span>Компания</span>
                      <ChevronRight className="size-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty state */}
            {filteredCompanies.length === 0 && (
              <div className="w-full bg-white rounded-3xl p-12 flex flex-col items-center justify-center text-center border border-black/[0.08]">
                <div className="size-14 rounded-2xl bg-[#f2f5f4] flex items-center justify-center mb-4">
                  <Search className="size-6 text-[#868685]" />
                </div>
                <h3 className="font-bold text-base text-[#163300] mb-1">
                  Компании не найдены
                </h3>
                <p className="text-sm text-[#868685] max-w-md mb-6">
                  Попробуйте изменить поисковый запрос или сбросить фильтры.
                </p>
                <Button
                  onClick={handleResetFilters}
                  className="bg-[#163300] text-white rounded-2xl font-semibold px-6"
                >
                  Сбросить фильтры
                </Button>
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

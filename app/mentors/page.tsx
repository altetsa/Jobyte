"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { MENTORS_DATA, MENTOR_CATEGORIES, Mentor } from "./data"
import { MentorBookingModal } from "./MentorBookingModal"
import { Header } from "../components/Header"
import { NavigationModal } from "../components/NavigationModal"
import { AstryxSortDropdown, SortOption } from "../components/AstryxSortDropdown"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Search,
  Star,
  Calendar,
  ArrowUpRight,
  ShieldCheck,
  TrendingUp,
  Bookmark,
  Check,
  Filter,
  X,
  Sparkles,
  ChevronRight,
  MessageSquare,
  DollarSign,
  Award,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react"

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
  count?: number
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

const MENTOR_COMPANIES = [
  { id: "all", label: "Все компании" },
  { id: "FAANG", label: "FAANG / Зарубеж" },
  { id: "Яндекс", label: "Яндекс" },
  { id: "Т-Банк", label: "Т-Банк" },
  { id: "Сбер", label: "Сбер" },
  { id: "VK", label: "VK" },
  { id: "Ozon", label: "Ozon" },
]

const MENTOR_FORMATS = [
  { id: "all", label: "Все форматы" },
  { id: "Mock", label: "Mock-собеседование" },
  { id: "1:1", label: "1:1 Менторство" },
  { id: "План", label: "Карьерный план" },
  { id: "Ревью", label: "Ревью резюме" },
]

const PRICE_TIERS = [
  { id: "all", label: "Любая стоимость" },
  { id: "under_5k", label: "до 5 000 ₽" },
  { id: "5k_8k", label: "5 000 - 8 000 ₽" },
  { id: "8k_12k", label: "8 000 - 12 000 ₽" },
  { id: "above_12k", label: "от 12 000 ₽" },
]

const MENTOR_SORT_OPTIONS: SortOption<"rating" | "price_asc" | "price_desc" | "experience">[] = [
  { value: "rating", label: "По рейтингу (5.0 → 1.0)" },
  { value: "price_asc", label: "Сначала дешевле" },
  { value: "price_desc", label: "Сначала дороже" },
  { value: "experience", label: "По опыту работы" },
]

export default function MentorsPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedPriceTier, setSelectedPriceTier] = useState("all")
  const [selectedCompany, setSelectedCompany] = useState("all")
  const [selectedFormat, setSelectedFormat] = useState("all")
  const [sortBy, setSortBy] = useState<"rating" | "price_asc" | "price_desc" | "experience">("rating")
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)

  // Booking Modal State
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null)
  const [isNavOpen, setIsNavOpen] = useState(false)

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedCategory !== "all" ||
    selectedPriceTier !== "all" ||
    selectedCompany !== "all" ||
    selectedFormat !== "all"

  const handleResetFilters = () => {
    setSearchQuery("")
    setSelectedCategory("all")
    setSelectedPriceTier("all")
    setSelectedCompany("all")
    setSelectedFormat("all")
    setSortBy("rating")
  }

  // Count helpers
  const countByCategory = (catId: string) => {
    if (catId === "all") return MENTORS_DATA.length
    return MENTORS_DATA.filter((m) => m.category === catId).length
  }

  const countByPrice = (tierId: string) => {
    if (tierId === "all") return MENTORS_DATA.length
    if (tierId === "under_5k") return MENTORS_DATA.filter((m) => m.priceNumber <= 5000).length
    if (tierId === "5k_8k") return MENTORS_DATA.filter((m) => m.priceNumber > 5000 && m.priceNumber <= 8000).length
    if (tierId === "8k_12k") return MENTORS_DATA.filter((m) => m.priceNumber > 8000 && m.priceNumber <= 12000).length
    if (tierId === "above_12k") return MENTORS_DATA.filter((m) => m.priceNumber > 12000).length
    return 0
  }

  const countByCompany = (compId: string) => {
    if (compId === "all") return MENTORS_DATA.length
    return MENTORS_DATA.filter((m) => m.company.toLowerCase().includes(compId.toLowerCase())).length
  }

  const countByFormat = (fmtId: string) => {
    if (fmtId === "all") return MENTORS_DATA.length
    return MENTORS_DATA.filter((m) =>
      m.tags.some((t) => t.toLowerCase().includes(fmtId.toLowerCase())) ||
      m.services.some((s) => s.title.toLowerCase().includes(fmtId.toLowerCase()))
    ).length
  }

  // Filter & Sorting Logic
  const filteredMentors = useMemo(() => {
    return MENTORS_DATA.filter((mentor) => {
      // 1. Category filter
      if (selectedCategory !== "all" && mentor.category !== selectedCategory) {
        return false
      }

      // 2. Price filter
      if (selectedPriceTier === "under_5k" && mentor.priceNumber > 5000) return false
      if (selectedPriceTier === "5k_8k" && (mentor.priceNumber <= 5000 || mentor.priceNumber > 8000)) return false
      if (selectedPriceTier === "8k_12k" && (mentor.priceNumber <= 8000 || mentor.priceNumber > 12000)) return false
      if (selectedPriceTier === "above_12k" && mentor.priceNumber <= 12000) return false

      // 3. Company filter
      if (selectedCompany !== "all" && !mentor.company.toLowerCase().includes(selectedCompany.toLowerCase())) {
        return false
      }

      // 4. Format filter
      if (selectedFormat !== "all") {
        const matchesTag = mentor.tags.some((t) => t.toLowerCase().includes(selectedFormat.toLowerCase()))
        const matchesService = mentor.services.some((s) => s.title.toLowerCase().includes(selectedFormat.toLowerCase()))
        if (!matchesTag && !matchesService) return false
      }

      // 5. Search query
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase()
        const matchName = mentor.name.toLowerCase().includes(q)
        const matchRole = mentor.role.toLowerCase().includes(q)
        const matchCompany = mentor.company.toLowerCase().includes(q)
        const matchTags = mentor.tags.some((t) => t.toLowerCase().includes(q))
        if (!matchName && !matchRole && !matchCompany && !matchTags) return false
      }
      return true
    }).sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating
      if (sortBy === "price_asc") return a.priceNumber - b.priceNumber
      if (sortBy === "price_desc") return b.priceNumber - a.priceNumber
      if (sortBy === "experience") return (b.experienceYears ?? 0) - (a.experienceYears ?? 0)
      return 0
    })
  }, [selectedCategory, selectedPriceTier, selectedCompany, selectedFormat, searchQuery, sortBy])

  // Reusable Filter Content (Desktop sidebar + Mobile drawer)
  const FilterContent = (
    <div className="flex flex-col gap-4">
      {/* 1. Направление (Специальность) */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-[#868685]">
          Направление
        </label>
        <div className="flex flex-wrap gap-1.5">
          {MENTOR_CATEGORIES.map((cat) => (
            <FilterTagPill
              key={cat.id}
              label={cat.label}
              count={countByCategory(cat.id)}
              isActive={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
            />
          ))}
        </div>
      </div>

      {/* 2. Стоимость сессии */}
      <div className="flex flex-col gap-2 pt-3 border-t border-black/[0.06]">
        <label className="text-xs font-semibold text-[#868685]">
          Стоимость сессии
        </label>
        <div className="flex flex-wrap gap-1.5">
          {PRICE_TIERS.map((tier) => (
            <FilterTagPill
              key={tier.id}
              label={tier.label}
              count={countByPrice(tier.id)}
              isActive={selectedPriceTier === tier.id}
              onClick={() => setSelectedPriceTier(tier.id)}
            />
          ))}
        </div>
      </div>

      {/* 3. Компания ментора */}
      <div className="flex flex-col gap-2 pt-3 border-t border-black/[0.06]">
        <label className="text-xs font-semibold text-[#868685]">
          Опыт в компании
        </label>
        <div className="flex flex-wrap gap-1.5">
          {MENTOR_COMPANIES.map((comp) => (
            <FilterTagPill
              key={comp.id}
              label={comp.label}
              count={countByCompany(comp.id)}
              isActive={selectedCompany === comp.id}
              onClick={() => setSelectedCompany(comp.id)}
            />
          ))}
        </div>
      </div>

      {/* 4. Формат консультации */}
      <div className="flex flex-col gap-2 pt-3 border-t border-black/[0.06]">
        <label className="text-xs font-semibold text-[#868685]">
          Формат сессии
        </label>
        <div className="flex flex-wrap gap-1.5">
          {MENTOR_FORMATS.map((fmt) => (
            <FilterTagPill
              key={fmt.id}
              label={fmt.label}
              count={countByFormat(fmt.id)}
              isActive={selectedFormat === fmt.id}
              onClick={() => setSelectedFormat(fmt.id)}
            />
          ))}
        </div>
      </div>

      {/* Stats highlight card */}
      <div className="bg-[#f8f7f1] rounded-xl p-3 border border-black/[0.06] flex items-center gap-3 mt-1">
        <TrendingUp className="size-5 text-[#8465de] shrink-0" />
        <div className="flex flex-col text-xs">
          <span className="font-semibold text-[#163300]">+42% к сумме оффера</span>
          <span className="text-[11px] text-[#868685]">87% кандидатов окупают менторство с 1-й зарплаты</span>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen w-full bg-[#f8f7f1] text-[#163300] relative overflow-x-hidden flex flex-col selection:bg-[#9fe870] selection:text-[#163300]">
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
        {/* Header */}
        <Header
          activePage="mentors"
          onOpenMenu={() => setIsNavOpen(true)}
        />

        {/* ================= HERO SECTION (Strictly matching Figma 323:5454) ================= */}
        <section className="w-full flex flex-col items-center justify-center text-center pt-2 sm:pt-4 pb-2 gap-2.5 sm:gap-3.5 select-none">
          {/* H1 Heading */}
          <h1 className="font-['Inter:Semi_Bold'] font-semibold text-2xl sm:text-4xl md:text-5xl lg:text-[48px] leading-[1.15] text-[#163300] tracking-[-0.5px] flex items-center justify-center flex-wrap gap-x-3 sm:gap-x-4 gap-y-2">
            {/* Trophy Avatar Icon Badge (Figma 133:3370) */}
            <span className="size-10 sm:size-12 md:size-[52px] rounded-full overflow-hidden shrink-0 shadow-xs hover:scale-105 transition-transform flex items-center justify-center">
              <img
                src="/assets/mentor-badge.svg"
                alt=""
                className="size-full object-contain block"
              />
            </span>

            <span>Знания.</span>

            {/* "Навыки." with hand-drawn lime curve underline (Figma 133:3366 / 133:3367) */}
            <span className="relative inline-block px-1 text-[#454745]">
              <span>Навыки.</span>
              <img
                src="/assets/mentor-underline.svg"
                alt=""
                className="absolute -bottom-1.5 sm:-bottom-2.5 left-0 w-full h-auto pointer-events-none"
              />
            </span>

            <span className="text-[#454745]">Результат.</span>
          </h1>

          {/* Subtitle */}
          <p className="font-['Inter:Regular'] font-normal text-xs sm:text-sm md:text-base text-[#868685] max-w-2xl mx-auto leading-relaxed">
            Персональные консультации, мок-собеседования и карьерный трекинг от ведущих IT-лидов
          </p>
        </section>

        {/* Top Row: Search bar + Counter & Sorting combined in ONE horizontal line */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 w-full">
          {/* Search Input (flexible width) */}
          <div className="relative flex-1 min-w-0">
            <input
              type="text"
              placeholder="Поиск менторов: имя, компания, роль или стек (Елена Карпова, Яндекс, System Design, FAANG...)"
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

          {/* Counter & Sorting Bar (compact in one line with search) */}
          <div className="h-14 bg-white rounded-2xl px-4 sm:px-5 border border-black/[0.08] shadow-xs flex items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0">
            <span className="text-xs sm:text-sm text-[#868685] whitespace-nowrap">
              Показано:{" "}
              <strong className="text-[#163300] font-bold">
                {filteredMentors.length}
              </strong>{" "}
              экспертов
            </span>

            {/* Mobile Filter Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="lg:hidden gap-1.5 h-8 text-xs font-semibold"
            >
              <SlidersHorizontal className="size-3.5" />
              <span>Фильтры</span>
              {hasActiveFilters && (
                <span className="size-4 rounded-full bg-[#163300] text-white text-[10px] flex items-center justify-center font-bold">
                  !
                </span>
              )}
            </Button>

            {/* Meta Astryx Sort Dropdown */}
            <AstryxSortDropdown
              value={sortBy}
              onChange={setSortBy}
              options={MENTOR_SORT_OPTIONS}
              label="Сортировка"
            />
          </div>
        </div>

        {/* ================= 2-COLUMN LAYOUT: FILTERS ON THE LEFT ================= */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start w-full">
          {/* ================= LEFT SIDEBAR: ALL FILTERS ================= */}
          <aside className="hidden lg:flex w-[280px] xl:w-[300px] 2xl:w-[320px] shrink-0 bg-white rounded-2xl p-4 sm:p-5 border border-black/[0.06] shadow-xs flex-col gap-4 sticky top-4 z-20 self-start">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="size-4 text-[#163300]" />
                <h3 className="font-['Inter:Bold'] font-bold text-base text-[#163300]">
                  Фильтры менторов
                </h3>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 text-xs text-[#868685] hover:text-[#163300] transition-colors cursor-pointer"
                >
                  <RotateCcw className="size-3" />
                  <span>Сбросить</span>
                </button>
              )}
            </div>

            {/* Reusable Filter Content */}
            {FilterContent}
          </aside>

          {/* ================= RIGHT MAIN AREA: MENTORS GRID ================= */}
          <main className="flex-1 min-w-0 w-full flex flex-col gap-4">
            {/* Mentors Cards Grid: Strictly 4 in a horizontal row on desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
              {filteredMentors.map((mentor) => (
                <div
                  key={mentor.id}
                  onClick={() => router.push(`/mentors/${mentor.id}`)}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-black/[0.06] shadow-sm hover:shadow-md hover:border-black/20 transition-all cursor-pointer flex flex-col justify-between gap-3 group"
                >
                  {/* Top: Avatar, Name, Company, Rating */}
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative size-12 rounded-full overflow-hidden shrink-0 border border-black/5 bg-gray-100 shadow-2xs">
                          <img
                            src={mentor.avatar}
                            alt={mentor.name}
                            className="w-full h-full object-cover"
                          />
                          {mentor.isOnline && (
                            <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-emerald-500 border-2 border-white" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <h3 className="font-['Inter:Bold'] font-bold text-sm sm:text-base text-[#163300] group-hover:text-black transition-colors truncate">
                            {mentor.name}
                          </h3>
                          <p className="text-xs text-[#454745] font-medium truncate">
                            {mentor.role}
                          </p>
                          <span className="text-[11px] text-[#868685] truncate block">
                            {mentor.company} · {mentor.experienceYears ?? 5}+ лет опыта
                          </span>
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-1 bg-amber-50 border border-amber-200/60 px-1.5 py-0.5 rounded-full shrink-0">
                        <Star className="size-3 fill-amber-400 text-amber-500" />
                        <span className="text-xs font-bold text-amber-900">{mentor.rating}</span>
                        <span className="text-[10px] text-amber-700">({mentor.reviewsCount})</span>
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="text-xs text-[#454745] line-clamp-2 leading-relaxed">
                      {mentor.bio}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {mentor.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-[#f8f7f1] border border-black/[0.06] text-[10px] font-medium text-[#163300]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom: Price & Booking Action */}
                  <div className="flex items-center justify-between pt-3 border-t border-black/[0.06]">
                    <div>
                      <span className="text-[11px] text-[#868685] block">Сессия 60 мин</span>
                      <strong className="text-sm font-['Inter:Bold'] font-bold text-[#163300]">
                        {mentor.price}
                      </strong>
                    </div>

                    <Button
                      variant="default"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        router.push(`/mentors/${mentor.id}`)
                      }}
                      className="font-semibold text-xs h-7 px-3 gap-1"
                    >
                      <Calendar className="size-3" />
                      <span>Записаться</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredMentors.length === 0 && (
              <div className="bg-white rounded-2xl p-12 sm:p-16 text-center flex flex-col items-center justify-center gap-3.5 border border-black/[0.06] w-full min-h-[380px] shadow-xs">
                <div className="size-14 rounded-full bg-[#f8f7f1] flex items-center justify-center text-[#868685]">
                  <Search className="size-6" />
                </div>
                <h4 className="font-['Inter:Bold'] font-bold text-lg text-[#163300]">
                  Менторы по заданным критериям не найдены
                </h4>
                <p className="text-xs text-[#868685] max-w-[420px] leading-relaxed">
                  Попробуйте смягчить критерии поиска или сбросить фильтры слева.
                </p>
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleResetFilters}
                  className="mt-2 font-semibold text-xs h-9 px-4 gap-1.5"
                >
                  <RotateCcw className="size-3.5" />
                  <span>Сбросить фильтры</span>
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileFilterOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl p-5 flex flex-col justify-between overflow-y-auto z-10 animate-in slide-in-from-right">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="size-4 text-[#163300]" />
                  <h3 className="font-['Inter:Bold'] font-bold text-base text-[#163300]">
                    Фильтры
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 rounded-lg text-[#868685] hover:text-[#163300] hover:bg-black/5"
                >
                  <X className="size-5" />
                </button>
              </div>

              {FilterContent}
            </div>

            <div className="pt-4 border-t border-black/[0.06] flex items-center gap-2 mt-4">
              {hasActiveFilters && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleResetFilters}
                  className="gap-1 text-xs"
                >
                  <RotateCcw className="size-3" />
                  <span>Сброс</span>
                </Button>
              )}
              <Button
                variant="default"
                size="sm"
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 bg-[#163300] text-white hover:bg-black"
              >
                Показать ({filteredMentors.length})
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      <MentorBookingModal
        isOpen={Boolean(selectedMentor)}
        mentor={selectedMentor}
        onClose={() => setSelectedMentor(null)}
      />

      {/* Navigation Modal */}
      <NavigationModal
        isOpen={isNavOpen}
        onClose={() => setIsNavOpen(false)}
        onNavigate={(sec) => {
          if (sec === "Главная") router.push("/")
          else if (sec === "Вакансии") router.push("/vacancies")
          else if (sec === "Резюме") router.push("/resumes")
          else if (sec === "Менторы") setIsNavOpen(false)
          else if (sec === "Компании") router.push("/companies")
          else if (sec.includes("Рекрутер") || sec.includes("B2B")) router.push("/recruiters")
        }}
      />
    </div>
  )
}

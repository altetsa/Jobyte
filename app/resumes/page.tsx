"use client"

import React, { useState, useMemo } from "react"
import Link from "@/src/lib/next-link"
import { Header } from "../components/Header"
import { NavigationModal } from "../components/NavigationModal"
import { AstryxSortDropdown, SortOption } from "../components/AstryxSortDropdown"
import { useCardWidth } from "../components/useCardWidth"
import {
  RESUMES_DATA,
  RESUME_CATEGORIES,
  RESUME_GRADES,
  RESUME_FORMATS,
  CandidateResume,
} from "./data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Search,
  MapPin,
  Briefcase,
  ExternalLink,
  ShieldCheck,
  Send,
  X,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Filter,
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

const RESUME_SORT_OPTIONS: SortOption<"relevance" | "salary_desc" | "experience">[] = [
  { value: "relevance", label: "По релевантности" },
  { value: "salary_desc", label: "По зарплате (выше)" },
  { value: "experience", label: "По опыту (дольше)" },
]

export default function ResumesPage() {
  const { cardRef, gridRef, cardWidthStyle } = useCardWidth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedGrade, setSelectedGrade] = useState<string>("all")
  const [selectedFormat, setSelectedFormat] = useState<string>("all")
  const [selectedLocation, setSelectedLocation] = useState<string>("all")
  const [selectedSalary, setSelectedSalary] = useState<string>("all")
  const [sortBy, setSortBy] = useState<"relevance" | "salary_desc" | "experience">("relevance")
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)
  const [isNavOpen, setIsNavOpen] = useState(false)

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedCategory !== "all" ||
    selectedGrade !== "all" ||
    selectedFormat !== "all" ||
    selectedLocation !== "all" ||
    selectedSalary !== "all"

  const handleResetFilters = () => {
    setSearchQuery("")
    setSelectedCategory("all")
    setSelectedGrade("all")
    setSelectedFormat("all")
    setSelectedLocation("all")
    setSelectedSalary("all")
    setSortBy("relevance")
  }

  // Filter & Sorting Logic
  const filteredResumes = useMemo(() => {
    return RESUMES_DATA.filter((cv) => {
      // Category
      if (selectedCategory !== "all" && cv.category !== selectedCategory) {
        return false
      }
      // Grade
      if (selectedGrade !== "all" && cv.grade !== selectedGrade) {
        return false
      }
      // Format
      if (selectedFormat !== "all" && cv.format !== selectedFormat) {
        return false
      }
      // Location
      if (selectedLocation !== "all") {
        if (selectedLocation === "Москва" && !cv.location.includes("Москва")) return false
        if (selectedLocation === "Санкт-Петербург" && !cv.location.includes("Санкт-Петербург")) return false
        if (
          selectedLocation === "Регионы РФ" &&
          (cv.location.includes("Москва") ||
            cv.location.includes("Санкт-Петербург") ||
            cv.location.includes("Алматы") ||
            cv.location.includes("Тбилиси") ||
            cv.location.includes("Ереван") ||
            cv.location.includes("Белград"))
        ) {
          return false
        }
        if (
          selectedLocation === "Зарубеж / Релокация" &&
          !cv.location.includes("Алматы") &&
          !cv.location.includes("Тбилиси") &&
          !cv.location.includes("Ереван") &&
          !cv.location.includes("Белград") &&
          !cv.readyToRelocate
        ) {
          return false
        }
      }
      // Salary
      if (selectedSalary !== "all") {
        if (selectedSalary === "до 200 000 ₽" && cv.salaryNumber > 200000) return false
        if (
          selectedSalary === "200 000 - 300 000 ₽" &&
          (cv.salaryNumber < 200000 || cv.salaryNumber > 300000)
        ) {
          return false
        }
        if (selectedSalary === "от 300 000 ₽" && cv.salaryNumber < 300000) return false
      }
      // Search
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim()
        const matchName = cv.name.toLowerCase().includes(q)
        const matchRole = cv.role.toLowerCase().includes(q)
        const matchLoc = cv.location.toLowerCase().includes(q)
        const matchStack = cv.stack.some((s) => s.toLowerCase().includes(q))
        const matchBio = cv.bio.toLowerCase().includes(q)
        if (!matchName && !matchRole && !matchLoc && !matchStack && !matchBio) {
          return false
        }
      }
      return true
    }).sort((a, b) => {
      if (sortBy === "salary_desc") return b.salaryNumber - a.salaryNumber
      if (sortBy === "experience") return b.experienceYears - a.experienceYears
      return 0
    })
  }, [selectedCategory, selectedGrade, selectedFormat, selectedLocation, selectedSalary, searchQuery, sortBy])

  // Count helpers
  const countByCategory = (cat: string) => {
    if (cat === "all") return RESUMES_DATA.length
    return RESUMES_DATA.filter((c) => c.category === cat).length
  }

  const countByGrade = (grd: string) => {
    if (grd === "all") return RESUMES_DATA.length
    return RESUMES_DATA.filter((c) => c.grade === grd).length
  }

  const countByFormat = (fmt: string) => {
    if (fmt === "all") return RESUMES_DATA.length
    return RESUMES_DATA.filter((c) => c.format === fmt).length
  }

  const countByLocation = (loc: string) => {
    if (loc === "all") return RESUMES_DATA.length
    if (loc === "Москва") return RESUMES_DATA.filter((c) => c.location.includes("Москва")).length
    if (loc === "Санкт-Петербург")
      return RESUMES_DATA.filter((c) => c.location.includes("Санкт-Петербург")).length
    if (loc === "Регионы РФ") {
      return RESUMES_DATA.filter(
        (c) =>
          !c.location.includes("Москва") &&
          !c.location.includes("Санкт-Петербург") &&
          !c.location.includes("Алматы") &&
          !c.location.includes("Тбилиси") &&
          !c.location.includes("Ереван") &&
          !c.location.includes("Белград"),
      ).length
    }
    if (loc === "Зарубеж / Релокация") {
      return RESUMES_DATA.filter(
        (c) =>
          c.location.includes("Алматы") ||
          c.location.includes("Тбилиси") ||
          c.location.includes("Ереван") ||
          c.location.includes("Белград") ||
          c.readyToRelocate,
      ).length
    }
    return 0
  }

  const countBySalary = (sal: string) => {
    if (sal === "all") return RESUMES_DATA.length
    if (sal === "до 200 000 ₽") return RESUMES_DATA.filter((c) => c.salaryNumber <= 200000).length
    if (sal === "200 000 - 300 000 ₽")
      return RESUMES_DATA.filter((c) => c.salaryNumber >= 200000 && c.salaryNumber <= 300000).length
    if (sal === "от 300 000 ₽") return RESUMES_DATA.filter((c) => c.salaryNumber >= 300000).length
    return 0
  }

  // Sidebar Filter Content (reusable for desktop & mobile)
  const FilterContent = (
    <div className="flex flex-col gap-4">
      {/* 1. Специальность */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-[#868685]">
          Специальность
        </label>
        <div className="flex flex-wrap gap-1.5">
          {RESUME_CATEGORIES.map((cat) => (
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

      {/* 2. Уровень (Грейд) */}
      <div className="flex flex-col gap-2 pt-3 border-t border-black/[0.06]">
        <label className="text-xs font-semibold text-[#868685]">
          Уровень (Грейд)
        </label>
        <div className="flex flex-wrap gap-1.5">
          <FilterTagPill
            label="Все"
            count={RESUMES_DATA.length}
            isActive={selectedGrade === "all"}
            onClick={() => setSelectedGrade("all")}
          />
          {RESUME_GRADES.map((grd) => (
            <FilterTagPill
              key={grd}
              label={grd}
              count={countByGrade(grd)}
              isActive={selectedGrade === grd}
              onClick={() => setSelectedGrade(grd)}
            />
          ))}
        </div>
      </div>

      {/* 3. Формат работы */}
      <div className="flex flex-col gap-2 pt-3 border-t border-black/[0.06]">
        <label className="text-xs font-semibold text-[#868685]">
          Формат работы
        </label>
        <div className="flex flex-wrap gap-1.5">
          <FilterTagPill
            label="Любой"
            count={RESUMES_DATA.length}
            isActive={selectedFormat === "all"}
            onClick={() => setSelectedFormat("all")}
          />
          {RESUME_FORMATS.map((fmt) => (
            <FilterTagPill
              key={fmt}
              label={fmt}
              count={countByFormat(fmt)}
              isActive={selectedFormat === fmt}
              onClick={() => setSelectedFormat(fmt)}
            />
          ))}
        </div>
      </div>

      {/* 4. Локация */}
      <div className="flex flex-col gap-2 pt-3 border-t border-black/[0.06]">
        <label className="text-xs font-semibold text-[#868685]">
          Локация
        </label>
        <div className="flex flex-wrap gap-1.5">
          {["all", "Москва", "Санкт-Петербург", "Регионы РФ", "Зарубеж / Релокация"].map((loc) => (
            <FilterTagPill
              key={loc}
              label={loc === "all" ? "Все локации" : loc}
              count={countByLocation(loc)}
              isActive={selectedLocation === loc}
              onClick={() => setSelectedLocation(loc)}
            />
          ))}
        </div>
      </div>

      {/* 5. Зарплата */}
      <div className="flex flex-col gap-2 pt-3 border-t border-black/[0.06]">
        <label className="text-xs font-semibold text-[#868685]">
          Зарплатные ожидания
        </label>
        <div className="flex flex-wrap gap-1.5">
          {["all", "до 200 000 ₽", "200 000 - 300 000 ₽", "от 300 000 ₽"].map((sal) => (
            <FilterTagPill
              key={sal}
              label={sal === "all" ? "Любая зарплата" : sal}
              count={countBySalary(sal)}
              isActive={selectedSalary === sal}
              onClick={() => setSelectedSalary(sal)}
            />
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen w-full bg-[#f4f9ff] text-[#163300] relative overflow-x-hidden flex flex-col selection:bg-[#9fe870] selection:text-[#163300]">
      {/* Background Texture Overlay */}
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
        <Header activePage="resumes" onOpenMenu={() => setIsNavOpen(true)} />

        {/* ================= HERO SECTION (Strictly Meta Astryx / Figma Typography Standard) ================= */}
        <section className="w-full flex flex-col items-center justify-center text-center pt-2 sm:pt-4 pb-2 gap-2.5 sm:gap-3.5 select-none">
          {/* H1 Heading */}
          <h1 className="font-['Inter:Semi_Bold'] font-semibold text-2xl sm:text-4xl md:text-5xl lg:text-[48px] leading-[1.15] text-[#163300] tracking-[-0.5px] flex items-center justify-center flex-wrap gap-x-3 sm:gap-x-4 gap-y-2">
            {/* Click / Hand Avatar Icon Badge */}
            <span className="size-10 sm:size-12 md:size-[52px] rounded-full overflow-hidden shrink-0 shadow-xs hover:scale-105 transition-transform flex items-center justify-center">
              <img
                src="/assets/vacancy-circle-badge.svg"
                alt=""
                className="size-full object-contain block"
              />
            </span>

            <span>IT.</span>

            {/* "Резюме." with hand-drawn lime curve underline */}
            <span className="relative inline-block px-1">
              <span>Резюме.</span>
              <img
                src="/assets/vacancy-underline.svg"
                alt=""
                className="absolute -bottom-1.5 sm:-bottom-2.5 left-0 w-full h-auto pointer-events-none"
              />
            </span>

            <span>Кандидаты.</span>
          </h1>

          {/* Subtitle */}
          <p className="font-['Inter:Regular'] font-normal text-xs sm:text-sm md:text-base text-[#868685] max-w-2xl mx-auto leading-relaxed">
            Проверенная база IT-специалистов: разработчики, дизайнеры, менеджеры и аналитики, открытые к новым предложениям
          </p>
        </section>

        {/* Top Row: Search input on left + Sort button on right matching card width */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 w-full">
          {/* Search Input (flexible width) */}
          <div className="relative flex-1 min-w-0">
            <input
              type="text"
              placeholder="Поиск резюме: имя, должность, стек технологий (Java, Python, UI/UX, Product, React...)"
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

          {/* Mobile Filter Button (visible only on mobile below lg) */}
          <Button
            variant="outline"
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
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
            options={RESUME_SORT_OPTIONS}
            label="Сортировка"
            variant="search"
            style={cardWidthStyle}
            className="w-full sm:w-[260px] md:w-[280px] lg:w-[280px] xl:w-[290px] 2xl:w-[300px] shrink-0"
          />
        </div>

        {/* ================= 2-COLUMN LAYOUT: FILTERS ON LEFT, 4-IN-A-ROW GRID ON RIGHT ================= */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start w-full">
          {/* ================= LEFT SIDEBAR (Desktop) ================= */}
          <aside className="hidden lg:flex w-[280px] xl:w-[300px] 2xl:w-[320px] shrink-0 bg-white rounded-2xl p-4 sm:p-5 border border-black/[0.06] shadow-xs flex-col sticky top-4 z-20 self-start h-[calc(100vh-2rem)] max-h-[calc(100vh-2rem)] overflow-hidden">
            {/* Sidebar Top: Title + Reset Button */}
            <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="size-4 text-[#163300]" />
                <h3 className="font-['Inter:Bold'] font-bold text-base text-[#163300]">
                  Фильтры
                </h3>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-xs text-[#868685] hover:text-[#163300] font-medium flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <RotateCcw className="size-3" />
                  <span>Сбросить</span>
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto pr-1 pt-3 flex flex-col gap-4 min-h-0 [scrollbar-width:thin] [scrollbar-color:#d5dbd7_transparent]">
              {FilterContent}
            </div>
          </aside>

          {/* ================= RIGHT MAIN AREA: CANDIDATE RESUMES GRID (STRICTLY 4 IN A ROW) ================= */}
          <main className="flex-1 min-w-0 w-full flex flex-col gap-4">
            {filteredResumes.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-black/[0.08] flex flex-col items-center justify-center gap-3">
                <div className="size-12 rounded-full bg-black/[0.04] flex items-center justify-center text-[#868685]">
                  <Search className="size-6" />
                </div>
                <h4 className="text-base font-bold text-[#163300]">
                  Кандидаты не найдены
                </h4>
                <p className="text-sm text-[#868685] max-w-sm">
                  Попробуйте смягчить фильтры или ввести другой поисковый запрос
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleResetFilters}
                  className="mt-2"
                >
                  Сбросить все фильтры
                </Button>
              </div>
            ) : (
              <div
                ref={gridRef}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4 w-full"
              >
                {filteredResumes.map((candidate, index) => (
                  <article
                    key={candidate.id}
                    ref={index === 0 ? cardRef : undefined}
                    className="bg-white rounded-2xl p-4 sm:p-5 border border-black/[0.06] shadow-xs hover:border-[#163300]/30 hover:shadow-md transition-all flex flex-col justify-between gap-3.5 group select-none"
                  >
                    {/* Top Content */}
                    <div className="flex flex-col gap-2.5">
                      {/* Header: Avatar, Name, Grade */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="size-10 sm:size-11 rounded-xl bg-[#163300] text-[#9fe870] font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                            {candidate.name.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1">
                              <h3 className="font-['Inter:Bold'] font-bold text-sm sm:text-base text-[#163300] truncate">
                                {candidate.name}
                              </h3>
                              {candidate.isVerified && (
                                <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-[#868685] truncate font-medium">
                              {candidate.role}
                            </p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#163300]/[0.08] text-[#163300] uppercase tracking-wider shrink-0">
                          {candidate.grade}
                        </span>
                      </div>

                      {/* Meta Tags: Experience, Location, Format, Salary */}
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="inline-flex items-center gap-1 bg-[#f8f7f1] px-2 py-0.5 rounded text-[#163300]">
                          <Briefcase className="size-3 text-[#163300]/60" />
                          Опыт {candidate.experienceYears} лет
                        </span>
                        <span className="inline-flex items-center gap-1 bg-[#f8f7f1] px-2 py-0.5 rounded text-[#163300]">
                          <MapPin className="size-3 text-[#163300]/60" />
                          {candidate.location.split("/")[0].trim()}
                        </span>
                        <span className="inline-flex items-center bg-[#9fe870]/25 text-[#163300] px-2 py-0.5 rounded font-bold">
                          {candidate.salary}
                        </span>
                      </div>

                      {/* Bio brief */}
                      <p className="text-xs text-[#454745] line-clamp-2 leading-relaxed">
                        {candidate.bio}
                      </p>

                      {/* Stack Chips */}
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {candidate.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/[0.04] text-[#163300]"
                          >
                            {tech}
                          </span>
                        ))}
                        {candidate.stack.length > 4 && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/[0.04] text-[#868685]">
                            +{candidate.stack.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-black/[0.06]">
                      <span className="text-[10px] text-[#868685]">
                        {candidate.updatedAt}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <a
                          href={`https://t.me/${candidate.telegram.replace("@", "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#24A1DE]/10 hover:bg-[#24A1DE]/20 text-[#24A1DE] text-xs font-semibold transition-colors"
                        >
                          <Send className="size-3" />
                          <span>ТГ</span>
                        </a>
                        <a
                          href={candidate.cvUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#163300] hover:bg-black text-white text-xs font-semibold shadow-2xs transition-all"
                        >
                          <span>CV</span>
                          <ExternalLink className="size-3 text-[#9fe870]" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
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
                  <h3 className="font-bold text-base text-[#163300]">Фильтры</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1.5 rounded-full hover:bg-black/5"
                >
                  <X className="size-5 text-[#868685]" />
                </button>
              </div>
              {FilterContent}
            </div>

            <div className="pt-4 border-t border-black/[0.06] flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={handleResetFilters}
              >
                Сбросить
              </Button>
              <Button
                className="flex-1 bg-[#163300] text-white hover:bg-black"
                onClick={() => setIsMobileFilterOpen(false)}
              >
                Показать ({filteredResumes.length})
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Drawer Modal */}
      <NavigationModal
        isOpen={isNavOpen}
        onClose={() => setIsNavOpen(false)}
      />
    </div>
  )
}

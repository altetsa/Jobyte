"use client"

import React, { useState, useMemo, useEffect, Suspense } from "react"
import Link from "@/src/lib/next-link"
import { useRouter, useSearchParams } from "@/src/lib/next-navigation"
import {
  VACANCIES_DATA,
  Vacancy,
  FILTER_PROFESSIONS,
  FILTER_GRADES,
  FILTER_LOCATIONS,
  FILTER_FORMATS,
  FILTER_SALARY_RANGES,
  FILTER_CURRENCIES,
  FILTER_EMPLOYMENT_TYPES,
  FILTER_CONTRACT_TYPES,
  FILTER_PERKS,
  FILTER_STACKS,
  FILTER_CONTACTS,
} from "./data"
import { VacancyModal } from "./VacancyModal"
import { DirectApplyModal } from "./DirectApplyModal"
import { Header } from "../components/Header"
import { VisibilityDropdown, VisibilitySettings, DEFAULT_VISIBILITY_SETTINGS } from "../components/VisibilityDropdown"
import { ProModal } from "./ProModal"
import { NavigationModal } from "../components/NavigationModal"
import { AstryxSortDropdown, SortOption } from "../components/AstryxSortDropdown"
import { useCardWidth } from "../components/useCardWidth"
import { CompanyLogo } from "../components/CompanyLogo"
import { CountrySelectorModal } from "../components/CountrySelectorModal"
import { SelectedCountriesChips } from "../components/SelectedCountriesChips"
import { COUNTRIES, type CountryCode } from "../components/countries"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Search,
  MapPin,
  Briefcase,
  ArrowUpRight,
  ShieldCheck,
  RotateCcw,
  SlidersHorizontal,
  X,
  Send,
  Building2,
  Sparkles,
  Clock,
  Eye,
  Code2,
  Globe,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

/**
 * FilterSection Component
 * Collapsible section wrapper with active count badge and animated chevron indicator.
 */
function FilterSection({
  title,
  countActive = 0,
  isCollapsed,
  onToggle,
  isFirst = false,
  children,
}: {
  title: string
  countActive?: number
  isCollapsed: boolean
  onToggle: () => void
  isFirst?: boolean
  children: React.ReactNode
}) {
  return (
    <div className={`flex flex-col gap-2 ${!isFirst ? "pt-3 border-t border-black/[0.06]" : ""}`}>
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center justify-between w-full group py-0.5 text-left select-none cursor-pointer focus:outline-none"
        aria-expanded={!isCollapsed}
      >
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[#868685] group-hover:text-[#163300] transition-colors">
            {title}
          </span>
          {countActive > 0 && (
            <span className="inline-flex items-center justify-center px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-[#163300] text-[#9fe870] min-w-[18px] h-[18px]">
              {countActive}
            </span>
          )}
        </div>
        <div className="size-5 rounded flex items-center justify-center text-[#868685] group-hover:text-[#163300] transition-colors">
          <ChevronDown
            className={`size-3.5 transition-transform duration-200 ${
              isCollapsed ? "-rotate-90 text-[#868685]/70" : "rotate-0 text-[#163300]"
            }`}
          />
        </div>
      </button>

      {!isCollapsed && (
        <div className="pt-0.5 animate-in fade-in-50 duration-150">
          {children}
        </div>
      )}
    </div>
  )
}

/**
 * FilterTagPill Component
 * High-contrast pill tag:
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
  count: number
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
      <span
        className={`text-[11px] px-1.5 py-0.5 rounded-md font-bold transition-colors ${
          isActive
            ? "bg-[#9fe870] text-[#163300]"
            : "bg-[#163300]/[0.08] text-[#163300]"
        }`}
      >
        {count}
      </span>
    </button>
  )
}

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

function cleanPublishedAt(dateStr?: string): string {
  if (!dateStr) return "Вчера"
  return dateStr.replace(/^опубликовано:?\s*/i, "").trim() || "Вчера"
}

/**
 * Vacancies Page
 * - Top Row: Search bar + Counter & Sorting combined in ONE horizontal line
 * - Left Sidebar (Filters) and Right Grid (Vacancies) start at the exact same vertical height
 * - Container max-w-[1720px] 2xl:max-w-[1840px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16
 */
function VacanciesContent() {
  const router = useRouter()
  const { cardRef, gridRef, cardWidthStyle } = useCardWidth()

  const searchParams = useSearchParams()

  // Search & Sorting (URL-synced)
  const initialSort = (searchParams.get("sort") as any) || "newest"
  const [sortBy, setSortBy] = useState<"newest" | "relevance" | "salary_desc" | "resume_match">(
    ["newest", "relevance", "salary_desc", "resume_match"].includes(initialSort) ? initialSort : "newest"
  )
  const [searchQuery, setSearchQuery] = useState("")

  // Sync sort to URL query params
  const handleSortChange = (newSort: "newest" | "relevance" | "salary_desc" | "resume_match") => {
    setSortBy(newSort)
    const params = new URLSearchParams(window.location.search)
    params.set("sort", newSort)
    window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`)
  }

  // Visibility Settings (localStorage-synced)
  const [visibilitySettings, setVisibilitySettings] = useState<VisibilitySettings>(DEFAULT_VISIBILITY_SETTINGS)
  const [viewedVacancies, setViewedVacancies] = useState<string[]>([])
  const [trackerVacancies, setTrackerVacancies] = useState<string[]>([])
  const [isProModalOpen, setIsProModalOpen] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedVisibility = localStorage.getItem("jobyte_vacancy_visibility")
      if (savedVisibility) {
        setVisibilitySettings(JSON.parse(savedVisibility))
      }
      const savedViewed = localStorage.getItem("jobyte_viewed_vacancies")
      if (savedViewed) {
        setViewedVacancies(JSON.parse(savedViewed))
      }
      const savedTracker = localStorage.getItem("jobyte_tracker_vacancies")
      if (savedTracker) {
        setTrackerVacancies(JSON.parse(savedTracker))
      }
    } catch (e) {
      console.error("Failed to load local storage preferences", e)
    }
  }, [])

  const handleVisibilityChange = (newSettings: VisibilitySettings) => {
    setVisibilitySettings(newSettings)
    try {
      localStorage.setItem("jobyte_vacancy_visibility", JSON.stringify(newSettings))
    } catch (e) {}
  }

  const markVacancyAsViewed = (id: string) => {
    setViewedVacancies((prev) => {
      if (prev.includes(id)) return prev
      const updated = [...prev, id]
      try {
        localStorage.setItem("jobyte_viewed_vacancies", JSON.stringify(updated))
      } catch (e) {}
      return updated
    })
  }

  const toggleVacancyInTracker = (id: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setTrackerVacancies((prev) => {
      const updated = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      try {
        localStorage.setItem("jobyte_tracker_vacancies", JSON.stringify(updated))
      } catch (e) {}
      return updated
    })
  }
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)

  // 11 Multi-Select Filter States
  const [selectedProfessions, setSelectedProfessions] = useState<string[]>([])
  const [selectedGrades, setSelectedGrades] = useState<string[]>([])
  const [selectedLocations, setSelectedLocations] = useState<CountryCode[]>([])
  const [selectedFormats, setSelectedFormats] = useState<string[]>([])
  const [selectedSalaries, setSelectedSalaries] = useState<string[]>([])
  const [selectedCurrencies, setSelectedCurrencies] = useState<string[]>([])
  const [selectedEmployment, setSelectedEmployment] = useState<string[]>([])
  const [selectedContracts, setSelectedContracts] = useState<string[]>([])
  const [selectedPerks, setSelectedPerks] = useState<string[]>([])
  const [selectedStacks, setSelectedStacks] = useState<string[]>([])
  const [selectedContacts, setSelectedContacts] = useState<string[]>([])

  // Modal states
  const [isCountryModalOpen, setIsCountryModalOpen] = useState(false)

  // Modals for Detail (Screen 2) & Direct Apply (Screen 3)
  const [detailVacancy, setDetailVacancy] = useState<Vacancy | null>(null)
  const [applyVacancy, setApplyVacancy] = useState<Vacancy | null>(null)
  const [isNavOpen, setIsNavOpen] = useState(false)

  // Collapsible Filter Accordion State
  // Default: Primary 5 are open, long secondary categories are collapsed
  const ALL_FILTER_SECTIONS = [
    "professions",
    "grades",
    "locations",
    "formats",
    "salaries",
    "currencies",
    "employment",
    "contracts",
    "perks",
    "stacks",
    "contacts",
  ] as const

  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({
    professions: false,
    grades: false,
    locations: false,
    formats: false,
    salaries: false,
    currencies: true,
    employment: true,
    contracts: true,
    perks: true,
    stacks: true,
    contacts: true,
  })

  const toggleSection = (key: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  // Generic toggle helper
  const toggleItem = (
    current: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    )
  }

  // Active filter count calculation
  const totalActiveFilters =
    selectedProfessions.length +
    selectedGrades.length +
    selectedLocations.length +
    selectedFormats.length +
    selectedSalaries.length +
    selectedCurrencies.length +
    selectedEmployment.length +
    selectedContracts.length +
    selectedPerks.length +
    selectedStacks.length +
    selectedContacts.length +
    (searchQuery.trim() ? 1 : 0)

  // Clear all filters handler
  const handleResetAllFilters = () => {
    setSearchQuery("")
    setSelectedProfessions([])
    setSelectedGrades([])
    setSelectedLocations([])
    setSelectedFormats([])
    setSelectedSalaries([])
    setSelectedCurrencies([])
    setSelectedEmployment([])
    setSelectedContracts([])
    setSelectedPerks([])
    setSelectedStacks([])
    setSelectedContacts([])
    setIsCountryModalOpen(false)
  }

  // Active Filter Chips List for the full-width bar above vacancies
  const activeFilterChips = useMemo(() => {
    const chips: {
      id: string
      category?: string
      label: string
      onRemove: () => void
    }[] = []

    if (searchQuery.trim()) {
      chips.push({
        id: `search-${searchQuery}`,
        category: "Поиск",
        label: searchQuery.trim(),
        onRemove: () => setSearchQuery(""),
      })
    }

    selectedProfessions.forEach((prof) => {
      chips.push({
        id: `prof-${prof}`,
        category: "Профессия",
        label: prof,
        onRemove: () => toggleItem(selectedProfessions, setSelectedProfessions, prof),
      })
    })

    selectedGrades.forEach((grade) => {
      chips.push({
        id: `grade-${grade}`,
        category: "Уровень",
        label: grade,
        onRemove: () => toggleItem(selectedGrades, setSelectedGrades, grade),
      })
    })

    selectedLocations.forEach((code) => {
      const country = COUNTRIES.find((c) => c.code === code)
      const flag = country?.flag ? `${country.flag} ` : ""
      const name = country?.name || code
      chips.push({
        id: `loc-${code}`,
        category: "Локация",
        label: `${flag}${name}`,
        onRemove: () => setSelectedLocations((prev) => prev.filter((c) => c !== code)),
      })
    })

    selectedFormats.forEach((fmt) => {
      chips.push({
        id: `fmt-${fmt}`,
        category: "Формат",
        label: fmt,
        onRemove: () => toggleItem(selectedFormats, setSelectedFormats, fmt),
      })
    })

    selectedSalaries.forEach((sal) => {
      chips.push({
        id: `sal-${sal}`,
        category: "Зарплата",
        label: sal,
        onRemove: () => toggleItem(selectedSalaries, setSelectedSalaries, sal),
      })
    })

    selectedCurrencies.forEach((cur) => {
      chips.push({
        id: `cur-${cur}`,
        category: "Валюта",
        label: cur,
        onRemove: () => toggleItem(selectedCurrencies, setSelectedCurrencies, cur),
      })
    })

    selectedEmployment.forEach((emp) => {
      chips.push({
        id: `emp-${emp}`,
        category: "Занятость",
        label: emp,
        onRemove: () => toggleItem(selectedEmployment, setSelectedEmployment, emp),
      })
    })

    selectedContracts.forEach((contract) => {
      chips.push({
        id: `contract-${contract}`,
        category: "Договор",
        label: contract,
        onRemove: () => toggleItem(selectedContracts, setSelectedContracts, contract),
      })
    })

    selectedPerks.forEach((perk) => {
      chips.push({
        id: `perk-${perk}`,
        category: "Бонусы",
        label: perk,
        onRemove: () => toggleItem(selectedPerks, setSelectedPerks, perk),
      })
    })

    selectedStacks.forEach((stack) => {
      chips.push({
        id: `stack-${stack}`,
        category: "Стек",
        label: stack,
        onRemove: () => toggleItem(selectedStacks, setSelectedStacks, stack),
      })
    })

    selectedContacts.forEach((contact) => {
      chips.push({
        id: `contact-${contact}`,
        category: "Контакт",
        label: contact,
        onRemove: () => toggleItem(selectedContacts, setSelectedContacts, contact),
      })
    })

    return chips
  }, [
    searchQuery,
    selectedProfessions,
    selectedGrades,
    selectedLocations,
    selectedFormats,
    selectedSalaries,
    selectedCurrencies,
    selectedEmployment,
    selectedContracts,
    selectedPerks,
    selectedStacks,
    selectedContacts,
  ])

  // Active Filter Chips Horizontal Scroll Navigation
  const chipsScrollRef = React.useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const checkChipsScroll = React.useCallback(() => {
    const el = chipsScrollRef.current
    if (!el) return
    const hasOverflow = el.scrollWidth > el.clientWidth + 2
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(hasOverflow && el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    // Initial check with short timeout to ensure layout/DOM calculation
    const timer = setTimeout(checkChipsScroll, 50)
    const el = chipsScrollRef.current
    if (!el) return () => clearTimeout(timer)

    el.addEventListener("scroll", checkChipsScroll, { passive: true })
    window.addEventListener("resize", checkChipsScroll)

    // Allow horizontal scrolling via vertical mouse wheel
    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY !== 0 && el.scrollWidth > el.clientWidth) {
        e.preventDefault()
        el.scrollLeft += e.deltaY * 0.9
        checkChipsScroll()
      }
    }
    el.addEventListener("wheel", handleWheel, { passive: false })

    return () => {
      clearTimeout(timer)
      el.removeEventListener("scroll", checkChipsScroll)
      window.removeEventListener("resize", checkChipsScroll)
      el.removeEventListener("wheel", handleWheel)
    }
  }, [checkChipsScroll, activeFilterChips.length])

  const scrollChipsLeft = () => {
    if (chipsScrollRef.current) {
      chipsScrollRef.current.scrollBy({ left: -260, behavior: "smooth" })
    }
  }

  const scrollChipsRight = () => {
    if (chipsScrollRef.current) {
      chipsScrollRef.current.scrollBy({ left: 260, behavior: "smooth" })
    }
  }

  // Dynamic Counters for each tag
  const getCountProfession = (p: string) =>
    VACANCIES_DATA.filter((v) => v.profession === p).length

  const getCountGrade = (g: string) =>
    VACANCIES_DATA.filter((v) => v.grade.toLowerCase().includes(g.toLowerCase())).length

  const getCountLocation = (code: CountryCode) => {
    const country = COUNTRIES.find((c) => c.code === code)
    const countryName = country?.name ?? code
    return VACANCIES_DATA.filter(
      (v) =>
        countryName === "Весь мир (Anywhere)"
          ? v.country.includes("Весь мир")
          : v.country === countryName || v.location.includes(countryName)
    ).length
  }

  const getCountFormat = (fmt: string) =>
    VACANCIES_DATA.filter((v) => v.workType === fmt).length

  const getCountSalary = (s: string) =>
    VACANCIES_DATA.filter((v) => v.salaryRange === s).length

  const getCountCurrency = (c: string) =>
    c === "Не имеет значения"
      ? VACANCIES_DATA.length
      : VACANCIES_DATA.filter((v) => v.currency === c).length

  const getCountEmployment = (e: string) =>
    VACANCIES_DATA.filter((v) => v.employmentType === e).length

  const getCountContract = (ct: string) =>
    VACANCIES_DATA.filter((v) => v.contractType === ct).length

  const getCountPerk = (pk: string) =>
    VACANCIES_DATA.filter((v) => v.perks?.includes(pk)).length

  const getCountStack = (st: string) =>
    VACANCIES_DATA.filter(
      (v) =>
        v.stack?.includes(st) ||
        v.tags.some((t) => t.toLowerCase().includes(st.toLowerCase()))
    ).length

  const getCountContact = (ct: string) =>
    VACANCIES_DATA.filter((v) => v.contactTypes?.includes(ct as any)).length

  // Filtered Vacancies
  const filteredVacancies = useMemo(() => {
    return VACANCIES_DATA.filter((v) => {
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim()
        const inTitle = v.title.toLowerCase().includes(q)
        const inCompany = v.company.toLowerCase().includes(q)
        const inLocation = v.location.toLowerCase().includes(q)
        const inTags = v.tags.some((t) => t.toLowerCase().includes(q))
        const inStack = v.stack?.some((s) => s.toLowerCase().includes(q))
        const inDesc = v.description.toLowerCase().includes(q)
        if (!inTitle && !inCompany && !inLocation && !inTags && !inStack && !inDesc) {
          return false
        }
      }

      // 1. Profession
      if (
        selectedProfessions.length > 0 &&
        !selectedProfessions.includes(v.profession)
      ) {
        return false
      }

      // 2. Grade
      if (
        selectedGrades.length > 0 &&
        !selectedGrades.some((g) => v.grade.toLowerCase().includes(g.toLowerCase()))
      ) {
        return false
      }

      // 3. Location
      if (selectedLocations.length > 0) {
        const match = selectedLocations.some((code) => {
          const country = COUNTRIES.find((c) => c.code === code)
          const countryName = country?.name ?? code
          return (
            countryName === "Весь мир (Anywhere)"
              ? v.country.includes("Весь мир")
              : v.country === countryName || v.location.includes(countryName)
          )
        })
        if (!match) return false
      }

      // 4. Format
      if (
        selectedFormats.length > 0 &&
        !selectedFormats.includes(v.workType)
      ) {
        return false
      }

      // 5. Salary range
      if (
        selectedSalaries.length > 0 &&
        !selectedSalaries.includes(v.salaryRange)
      ) {
        return false
      }

      // 6. Currency
      if (
        selectedCurrencies.length > 0 &&
        !selectedCurrencies.includes("Не имеет значения") &&
        !selectedCurrencies.includes(v.currency)
      ) {
        return false
      }

      // 7. Employment type
      if (
        selectedEmployment.length > 0 &&
        !selectedEmployment.includes(v.employmentType)
      ) {
        return false
      }

      // 8. Contract type
      if (
        selectedContracts.length > 0 &&
        !selectedContracts.includes(v.contractType)
      ) {
        return false
      }

      // 9. Perks
      if (
        selectedPerks.length > 0 &&
        !selectedPerks.some((p) => v.perks?.includes(p))
      ) {
        return false
      }

      // 10. Stack
      if (selectedStacks.length > 0) {
        const match = selectedStacks.some(
          (st) =>
            v.stack?.includes(st) ||
            v.tags.some((t) => t.toLowerCase().includes(st.toLowerCase()))
        )
        if (!match) return false
      }

      // 11. Contact types
      if (
        selectedContacts.length > 0 &&
        !selectedContacts.some((c) => v.contactTypes?.includes(c as any))
      ) {
        return false
      }

      // Visibility Control 1: Hide viewed
      if (visibilitySettings.hideViewed && viewedVacancies.includes(v.id)) {
        return false
      }

      // Visibility Control 1: Hide in tracker
      if (visibilitySettings.hideInTracker && trackerVacancies.includes(v.id)) {
        return false
      }

      return true
    }).sort((a, b) => {
      if (sortBy === "salary_desc") {
        return b.salaryNumber - a.salaryNumber
      }
      if (sortBy === "relevance" && searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const aTitleMatch = a.title.toLowerCase().includes(q) ? 2 : 0
        const bTitleMatch = b.title.toLowerCase().includes(q) ? 2 : 0
        return bTitleMatch - aTitleMatch
      }
      if (sortBy === "newest") {
        return parseInt(b.id || "0") - parseInt(a.id || "0")
      }
      return 0
    })
  }, [
    searchQuery,
    selectedProfessions,
    selectedGrades,
    selectedLocations,
    selectedFormats,
    selectedSalaries,
    selectedCurrencies,
    selectedEmployment,
    selectedContracts,
    selectedPerks,
    selectedStacks,
    selectedContacts,
    sortBy,
    visibilitySettings,
    viewedVacancies,
    trackerVacancies,
  ])

  // Reusable Sidebar Content
  const renderSidebarFilters = () => (
    <>
      {/* 1. Моя профессия */}
      <FilterSection
        title="Моя профессия"
        countActive={selectedProfessions.length}
        isCollapsed={Boolean(collapsedSections.professions)}
        onToggle={() => toggleSection("professions")}
        isFirst
      >
        <div className="flex flex-wrap gap-1.5">
          {FILTER_PROFESSIONS.map((prof) => (
            <FilterTagPill
              key={prof}
              label={prof}
              count={getCountProfession(prof)}
              isActive={selectedProfessions.includes(prof)}
              onClick={() => toggleItem(selectedProfessions, setSelectedProfessions, prof)}
            />
          ))}
        </div>
      </FilterSection>

      {/* 2. Мой уровень */}
      <FilterSection
        title="Мой уровень"
        countActive={selectedGrades.length}
        isCollapsed={Boolean(collapsedSections.grades)}
        onToggle={() => toggleSection("grades")}
      >
        <div className="flex flex-wrap gap-1.5">
          {FILTER_GRADES.map((grade) => (
            <FilterTagPill
              key={grade}
              label={grade}
              count={getCountGrade(grade)}
              isActive={selectedGrades.includes(grade)}
              onClick={() => toggleItem(selectedGrades, setSelectedGrades, grade)}
            />
          ))}
        </div>
      </FilterSection>

      {/* 3. Локация */}
      <FilterSection
        title="Локация"
        countActive={selectedLocations.length}
        isCollapsed={Boolean(collapsedSections.locations)}
        onToggle={() => toggleSection("locations")}
      >
        <SelectedCountriesChips
          selectedCountries={selectedLocations}
          onRemove={(code) =>
            setSelectedLocations((prev) => prev.filter((c) => c !== code))
          }
          onOpenModal={() => setIsCountryModalOpen(true)}
        />
      </FilterSection>

      {/* 4. Вид формата */}
      <FilterSection
        title="Вид формата"
        countActive={selectedFormats.length}
        isCollapsed={Boolean(collapsedSections.formats)}
        onToggle={() => toggleSection("formats")}
      >
        <div className="flex flex-wrap gap-1.5">
          {FILTER_FORMATS.map((fmt) => (
            <FilterTagPill
              key={fmt}
              label={fmt}
              count={getCountFormat(fmt)}
              isActive={selectedFormats.includes(fmt)}
              onClick={() => toggleItem(selectedFormats, setSelectedFormats, fmt)}
            />
          ))}
        </div>
      </FilterSection>

      {/* 5. Уровень зарплаты */}
      <FilterSection
        title="Уровень зарплаты"
        countActive={selectedSalaries.length}
        isCollapsed={Boolean(collapsedSections.salaries)}
        onToggle={() => toggleSection("salaries")}
      >
        <div className="flex flex-wrap gap-1.5">
          {FILTER_SALARY_RANGES.map((range) => (
            <FilterTagPill
              key={range}
              label={range}
              count={getCountSalary(range)}
              isActive={selectedSalaries.includes(range)}
              onClick={() => toggleItem(selectedSalaries, setSelectedSalaries, range)}
            />
          ))}
        </div>
      </FilterSection>

      {/* 6. Валюта зарплаты */}
      <FilterSection
        title="Валюта зарплаты"
        countActive={selectedCurrencies.length}
        isCollapsed={Boolean(collapsedSections.currencies)}
        onToggle={() => toggleSection("currencies")}
      >
        <div className="flex flex-wrap gap-1.5">
          {FILTER_CURRENCIES.map((cur) => (
            <FilterTagPill
              key={cur}
              label={cur}
              count={getCountCurrency(cur)}
              isActive={selectedCurrencies.includes(cur)}
              onClick={() => toggleItem(selectedCurrencies, setSelectedCurrencies, cur)}
            />
          ))}
        </div>
      </FilterSection>

      {/* 7. Тип занятости */}
      <FilterSection
        title="Тип занятости"
        countActive={selectedEmployment.length}
        isCollapsed={Boolean(collapsedSections.employment)}
        onToggle={() => toggleSection("employment")}
      >
        <div className="flex flex-wrap gap-1.5">
          {FILTER_EMPLOYMENT_TYPES.map((emp) => (
            <FilterTagPill
              key={emp}
              label={emp}
              count={getCountEmployment(emp)}
              isActive={selectedEmployment.includes(emp)}
              onClick={() => toggleItem(selectedEmployment, setSelectedEmployment, emp)}
            />
          ))}
        </div>
      </FilterSection>

      {/* 8. Оформление / договор */}
      <FilterSection
        title="Оформление / договор"
        countActive={selectedContracts.length}
        isCollapsed={Boolean(collapsedSections.contracts)}
        onToggle={() => toggleSection("contracts")}
      >
        <div className="flex flex-wrap gap-1.5">
          {FILTER_CONTRACT_TYPES.map((ct) => (
            <FilterTagPill
              key={ct}
              label={ct}
              count={getCountContract(ct)}
              isActive={selectedContracts.includes(ct)}
              onClick={() => toggleItem(selectedContracts, setSelectedContracts, ct)}
            />
          ))}
        </div>
      </FilterSection>

      {/* 9. Условия и бонусы */}
      <FilterSection
        title="Условия и бонусы"
        countActive={selectedPerks.length}
        isCollapsed={Boolean(collapsedSections.perks)}
        onToggle={() => toggleSection("perks")}
      >
        <div className="flex flex-wrap gap-1.5">
          {FILTER_PERKS.map((pk) => (
            <FilterTagPill
              key={pk}
              label={pk}
              count={getCountPerk(pk)}
              isActive={selectedPerks.includes(pk)}
              onClick={() => toggleItem(selectedPerks, setSelectedPerks, pk)}
            />
          ))}
        </div>
      </FilterSection>

      {/* 10. Популярный стек */}
      <FilterSection
        title="Популярный стек"
        countActive={selectedStacks.length}
        isCollapsed={Boolean(collapsedSections.stacks)}
        onToggle={() => toggleSection("stacks")}
      >
        <div className="flex flex-wrap gap-1.5">
          {FILTER_STACKS.map((st) => (
            <FilterTagPill
              key={st}
              label={st}
              count={getCountStack(st)}
              isActive={selectedStacks.includes(st)}
              onClick={() => toggleItem(selectedStacks, setSelectedStacks, st)}
            />
          ))}
        </div>
      </FilterSection>

      {/* 11. Вид контакта */}
      <FilterSection
        title="Вид контакта"
        countActive={selectedContacts.length}
        isCollapsed={Boolean(collapsedSections.contacts)}
        onToggle={() => toggleSection("contacts")}
      >
        <div className="flex flex-wrap gap-1.5">
          {FILTER_CONTACTS.map((ct) => (
            <FilterTagPill
              key={ct}
              label={ct}
              count={getCountContact(ct)}
              isActive={selectedContacts.includes(ct)}
              onClick={() => toggleItem(selectedContacts, setSelectedContacts, ct)}
            />
          ))}
        </div>
      </FilterSection>
    </>
  )

  return (
    <div className="min-h-screen w-full bg-[#f2f5f4] text-[#163300] relative overflow-x-clip flex flex-col selection:bg-[#9fe870] selection:text-[#163300]">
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
          activePage="vacancies"
          onOpenMenu={() => setIsNavOpen(true)}
        />

        {/* ================= HERO SECTION (Strictly Meta Astryx / Figma Typography Standard) ================= */}
        <section className="w-full flex flex-col items-center justify-center text-center pt-2 sm:pt-4 pb-2 gap-2.5 sm:gap-3.5 select-none">
          {/* H1 Heading (Figma 117:3251) */}
          <h1 className="font-['Inter:Semi_Bold'] font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-[48px] leading-[1.1] sm:leading-[1.15] text-[#163300] tracking-[-0.5px] flex items-center justify-center flex-wrap gap-2.5 sm:gap-3">
            {/* Click / Hand Avatar Icon Badge (Figma 117:3253: 60x60 in #163300) */}
            <span className="size-11 sm:size-13 md:size-[54px] lg:size-[60px] rounded-full overflow-hidden shrink-0 shadow-xs hover:scale-105 transition-transform flex items-center justify-center bg-[#163300]">
              <img
                src="/assets/vacancy-circle-badge.svg"
                alt=""
                className="size-full object-contain block"
              />
            </span>

            <span>IT.</span>

            {/* "Вакансии." with hand-drawn lime curve underline (Figma 132:3056 / 132:3057) */}
            <span className="relative inline-block px-1">
              <span>Вакансии.</span>
              <img
                src="/assets/vacancy-underline.svg"
                alt=""
                className="absolute -bottom-1.5 sm:-bottom-2.5 left-0 w-full h-auto pointer-events-none"
              />
            </span>

            <span>Здесь.</span>
          </h1>

          {/* Subtitle */}
          <p className="font-['Inter:Regular'] font-normal text-xs sm:text-sm md:text-base text-[#868685] max-w-2xl mx-auto leading-relaxed">
            Поиск актуальных предложений от аккредитованных IT-компаний и технологических стартапов
          </p>
        </section>

        {/* Top Row: Search input on left + Sort button on right matching card width */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 w-full">
          {/* Search Input (flexible width) */}
          <div className="relative flex-1 min-w-0">
            <input
              type="text"
              placeholder="Поиск по вакансиям: должность, стек, компания (UI/UX, Go, Python, Ozon, Альфа...)"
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
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden h-14 px-5 rounded-2xl bg-white border border-black/[0.08] shadow-xs gap-2 text-sm font-semibold text-[#163300] shrink-0 hover:bg-[#FAF9F5]"
          >
            <SlidersHorizontal className="size-4" />
            <span>Фильтры</span>
            {totalActiveFilters > 0 && (
              <span className="size-5 rounded-full bg-[#163300] text-white text-[11px] flex items-center justify-center font-bold">
                {totalActiveFilters}
              </span>
            )}
          </Button>

          {/* Dual Independent Controls: 1. Visibility ("Что показывать") + 2. Sort ("Сначала новые") */}
          <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
            {/* Control 1: Popover / Multi-select ("Что показывать") */}
            <VisibilityDropdown
              settings={visibilitySettings}
              onChange={handleVisibilityChange}
              className="w-full sm:w-auto shrink-0"
            />

            {/* Control 2: Single-select Sort ("Сначала новые") */}
            <AstryxSortDropdown
              value={sortBy}
              onChange={handleSortChange}
              hasSearchQuery={Boolean(searchQuery.trim())}
              onProClick={() => setIsProModalOpen(true)}
              label="Сортировка"
              variant="search"
              className="w-full sm:w-auto shrink-0"
            />
          </div>
        </div>

        {/* ================= 2-COLUMN LAYOUT: STRICTLY FILTERS ON THE LEFT ================= */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start w-full min-h-[1000px]">
          {/* ================= LEFT SIDEBAR (Desktop) ================= */}
          <aside className="hidden lg:flex w-[280px] xl:w-[300px] 2xl:w-[320px] shrink-0 bg-white rounded-2xl p-4 sm:p-5 border border-black/[0.06] shadow-xs flex-col sticky top-4 z-20 self-start h-[calc(100vh-2rem)] max-h-[calc(100vh-2rem)] overflow-hidden">
            {/* Sidebar Top: Title + Reset Button */}
            <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="size-4 text-[#163300]" />
                <h3 className="font-['Inter:Bold'] font-bold text-base text-[#163300]">
                  Фильтры
                </h3>
                {totalActiveFilters > 0 && (
                  <span className="size-5 rounded-full bg-[#163300] text-white text-[11px] font-bold flex items-center justify-center">
                    {totalActiveFilters}
                  </span>
                )}
              </div>

              {totalActiveFilters > 0 && (
                <button
                  type="button"
                  onClick={handleResetAllFilters}
                  className="inline-flex items-center gap-1 text-xs text-[#868685] hover:text-[#163300] transition-colors cursor-pointer font-medium"
                  title="Сбросить все выбранные фильтры"
                >
                  <RotateCcw className="size-3" />
                  <span>Сбросить</span>
                </button>
              )}
            </div>

            {/* Sidebar Filter Categories - Scrollable inner area */}
            <div
              style={{ scrollbarGutter: "stable" }}
              className="flex-1 overflow-y-auto pr-1 pt-3 pb-3 flex flex-col gap-4 min-h-0 [scrollbar-width:thin] [scrollbar-color:#d5dbd7_transparent]"
            >
              {renderSidebarFilters()}
            </div>

            {/* Safety badge - Always pinned at the very bottom of the sidebar */}
            <div className="pt-3 border-t border-black/[0.06] shrink-0 mt-auto">
              <div className="flex items-start gap-2 bg-[#f8f7f1] rounded-xl p-3 border border-black/[0.06] text-[11px] text-[#454745] leading-relaxed select-none">
                <ShieldCheck className="size-4 shrink-0 text-emerald-800 mt-0.5" />
                <span>
                  Все вакансии проверены модераторами Jobyte и имеют прямое подтверждение от нанимающих команд.
                </span>
              </div>
            </div>
          </aside>

          {/* ================= RIGHT MAIN AREA: VACANCIES ================= */}
          {/* Vacancies start at the EXACT SAME TOP BASELINE as the filters sidebar */}
          <main className="flex-1 min-w-0 w-full flex flex-col gap-4 min-h-[1000px]">
            {/* Active Filters Bar: matching search bar height (h-14), full width of vacancies container */}
            {activeFilterChips.length > 0 && (
              <div className="w-full h-14 min-h-14 bg-white rounded-2xl border border-black/[0.08] shadow-xs px-3 sm:px-4 flex items-center justify-between gap-2.5 sm:gap-3 select-none animate-in fade-in-50 duration-200">
                {/* Left: Filter Icon & Count */}
                <div className="flex items-center gap-2 text-xs font-semibold text-[#163300] shrink-0">
                  <SlidersHorizontal className="size-4 text-[#163300]" />
                  <span className="hidden md:inline">Фильтры:</span>
                  <span className="size-5 rounded-full bg-[#163300] text-[#9fe870] text-[11px] font-bold flex items-center justify-center">
                    {activeFilterChips.length}
                  </span>
                </div>

                {/* Center: Scrollable Chips Row with Left/Right Nav Buttons and Fades */}
                <div className="relative flex-1 min-w-0 flex items-center gap-1 sm:gap-1.5">
                  {/* Left Scroll Button */}
                  {canScrollLeft && (
                    <button
                      type="button"
                      onClick={scrollChipsLeft}
                      className="size-7 rounded-full bg-white border border-black/10 shadow-xs hover:bg-[#f4f7f5] hover:border-black/20 text-[#163300] flex items-center justify-center shrink-0 cursor-pointer transition-all duration-150 active:scale-95 z-10"
                      title="Листать фильтры влево"
                      aria-label="Листать влево"
                    >
                      <ChevronLeft className="size-4 stroke-[2.5]" />
                    </button>
                  )}

                  {/* Left Gradient Edge Mask */}
                  {canScrollLeft && (
                    <div className="absolute left-8 top-0 bottom-0 w-5 bg-gradient-to-r from-white to-transparent pointer-events-none z-[5]" />
                  )}

                  {/* Chips Scroll Viewport */}
                  <div
                    ref={chipsScrollRef}
                    className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden w-full py-1 scroll-smooth"
                  >
                    {activeFilterChips.map((chip) => (
                      <span
                        key={chip.id}
                        className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-[#f4f7f5] hover:bg-[#ebf0ec] text-[#163300] text-xs font-medium border border-black/[0.06] shrink-0 transition-colors"
                      >
                        {chip.category && (
                          <span className="text-[#868685] text-[11px] font-normal hidden lg:inline">
                            {chip.category}:
                          </span>
                        )}
                        <span className="font-semibold text-[#163300]">{chip.label}</span>
                        <button
                          type="button"
                          onClick={chip.onRemove}
                          className="size-4 rounded-full flex items-center justify-center text-[#868685] hover:text-[#163300] hover:bg-black/10 transition-colors ml-0.5 cursor-pointer"
                          title={`Удалить ${chip.label}`}
                        >
                          <X className="size-3 stroke-[2.5]" />
                        </button>
                      </span>
                    ))}
                  </div>

                  {/* Right Gradient Edge Mask */}
                  {canScrollRight && (
                    <div className="absolute right-8 top-0 bottom-0 w-5 bg-gradient-to-l from-white to-transparent pointer-events-none z-[5]" />
                  )}

                  {/* Right Scroll Button */}
                  {canScrollRight && (
                    <button
                      type="button"
                      onClick={scrollChipsRight}
                      className="size-7 rounded-full bg-white border border-black/10 shadow-xs hover:bg-[#f4f7f5] hover:border-black/20 text-[#163300] flex items-center justify-center shrink-0 cursor-pointer transition-all duration-150 active:scale-95 z-10"
                      title="Листать фильтры вправо"
                      aria-label="Листать вправо"
                    >
                      <ChevronRight className="size-4 stroke-[2.5]" />
                    </button>
                  )}
                </div>

                {/* Right: Quick Reset Button & Found Count */}
                <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 pl-2.5 sm:pl-3 border-l border-black/[0.08]">
                  <span className="text-xs text-[#868685] hidden xl:inline font-medium">
                    Найдено: <strong className="text-[#163300]">{filteredVacancies.length}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={handleResetAllFilters}
                    className="text-xs font-semibold text-[#868685] hover:text-[#163300] transition-colors cursor-pointer inline-flex items-center gap-1.5 py-1 px-1.5 rounded-lg hover:bg-black/5"
                    title="Сбросить все выбранные фильтры"
                  >
                    <RotateCcw className="size-3" />
                    <span className="hidden sm:inline">Сбросить все</span>
                    <span className="sm:hidden">Сбросить</span>
                  </button>
                </div>
              </div>
            )}

            {/* Vacancies Grid: 4 in a horizontal row on large desktop screens matching Figma 117:3354 */}
            <div
              ref={gridRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4 sm:gap-5"
            >
              {filteredVacancies.map((vacancy, index) => {
                const isViewed = viewedVacancies.includes(vacancy.id)
                const isInTracker = trackerVacancies.includes(vacancy.id)

                return (
                  <a
                    key={vacancy.id}
                    ref={index === 0 ? cardRef : undefined}
                    href={`/vacancies/${vacancy.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => markVacancyAsViewed(vacancy.id)}
                    className="bg-white rounded-[16px] p-5 border border-black/[0.06] shadow-xs hover:shadow-md hover:border-black/15 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[380px] sm:min-h-[399px] h-full group select-none no-underline text-inherit relative"
                  >
                  {/* Top content */}
                  <div className="flex flex-col gap-5 sm:gap-6">
                    {/* 1. Header: Salary (Left) & Published At + Clock (Right) (Figma 117:3356) */}
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-['Inter'] font-semibold text-sm text-[#0A0A0A] leading-5 truncate">
                        {formatCardSalary(vacancy.salary)}
                      </span>
                      <div className="flex items-center gap-1.5 text-[#737373] text-sm font-medium shrink-0">
                        <span>{cleanPublishedAt(vacancy.publishedAt)}</span>
                        <Clock className="size-4 text-[#737373] stroke-[1.8]" />
                      </div>
                    </div>

                    {/* 2. Main Title & Badges (Figma 117:3362) */}
                    <div className="flex flex-col gap-5 sm:gap-6">
                      <h3 className="font-['Inter'] font-normal sm:font-medium text-2xl sm:text-[26px] lg:text-[28px] xl:text-[30px] leading-[32px] sm:leading-[34px] lg:leading-[36px] text-[#0A0A0A] tracking-[-0.01em] group-hover:text-black transition-colors break-words">
                        {vacancy.title}
                      </h3>

                      {/* Badges Container matching Figma 117:3364 (Frame 8) */}
                      <div className="flex flex-wrap gap-2">
                        {/* Badge 1: Grade / Level */}
                        <span className="inline-flex items-center gap-1.5 h-7 px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                          <Briefcase className="size-3.5 text-[#0A0A0A]" />
                          <span>{vacancy.grade === "Senior" ? "Senior Lead" : vacancy.grade || "Middle"}</span>
                        </span>

                        {/* Badge 2: Stack / Tag with counter */}
                        <span className="inline-flex items-center gap-1.5 h-7 px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                          <Code2 className="size-3.5 text-[#0A0A0A]" />
                          <span>{vacancy.stack?.[0] || vacancy.tags?.[0] || "Frontend"}</span>
                          <span className="font-mono text-[#737373] text-[11px] font-normal">
                            {vacancy.stack && vacancy.stack.length > 1 ? `+${vacancy.stack.length - 1}` : "20+"}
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

                    {/* 4. Bottom Footer: Company Logo + Name & Profession + Views Counter (Figma 117:3370) */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Logo 40x40 full square ("как квадратик полностью") */}
                        <div className="size-10 rounded-[8px] overflow-hidden shrink-0 shadow-2xs">
                          <CompanyLogo
                            company={vacancy.company}
                            logoUrl={vacancy.companyLogo}
                          />
                        </div>

                        {/* Name & Profession */}
                        <div className="flex flex-col min-w-0">
                          <span
                            onClick={(e) => {
                              e.preventDefault()
                              e.stopPropagation()
                              const compSlug = vacancy.company.toLowerCase().includes("яндекс")
                                ? "yandex"
                                : vacancy.company.toLowerCase().includes("ozon")
                                ? "ozon"
                                : vacancy.company.toLowerCase().includes("банк")
                                ? "tbank"
                                : vacancy.company.toLowerCase().includes("авито")
                                ? "avito"
                                : "yandex"
                              window.open(`/companies/${compSlug}`, "_blank")
                            }}
                            className="font-['Inter'] font-semibold text-base leading-6 text-[#0A0A0A] truncate hover:underline cursor-pointer"
                          >
                            {vacancy.company}
                          </span>
                          <span className="font-['Inter'] font-medium text-xs leading-4 text-[#737373] truncate">
                            {vacancy.profession || vacancy.categoryName || "Developer"}
                          </span>
                        </div>
                      </div>

                      {/* Views counter with Eye icon: 1 when viewed, 0 when not viewed */}
                      <div
                        className={`flex items-center gap-1.5 shrink-0 transition-colors ${
                          isViewed ? "text-[#163300]" : "text-[#737373]"
                        }`}
                        title={isViewed ? "Вакансия просмотрена (1)" : "Вакансия еще не просмотрена (0)"}
                      >
                        <Eye className={`size-4 stroke-[1.8] ${isViewed ? "text-[#163300]" : "text-[#737373]"}`} />
                        <span className={`font-['Inter'] text-xs ${isViewed ? "font-semibold text-[#163300]" : "font-medium text-[#737373]"}`}>
                          {isViewed ? 1 : 0}
                        </span>
                      </div>
                    </div>
                  </div>
                </a>
                )
              })}
            </div>

            {/* Empty State: Container never shrinks */}
            {filteredVacancies.length === 0 && (
              <div className="bg-white rounded-2xl p-12 sm:p-16 text-center flex flex-col items-center justify-center gap-3.5 border border-black/[0.06] w-full min-h-[380px] shadow-xs">
                <div className="size-14 rounded-full bg-[#f8f7f1] flex items-center justify-center text-[#868685]">
                  <Search className="size-6" />
                </div>
                <h4 className="font-['Inter:Bold'] font-bold text-lg text-[#163300]">
                  По заданным фильтрам вакансий не найдено
                </h4>
                <p className="text-xs text-[#868685] max-w-[420px] leading-relaxed">
                  Попробуйте изменить поисковый запрос, выбрать другие теги или сбросить активные фильтры.
                </p>
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleResetAllFilters}
                  className="mt-2 font-semibold text-xs h-9 px-4 gap-1.5"
                >
                  <RotateCcw className="size-3.5" />
                  <span>Сбросить все фильтры</span>
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Drawer for Filters */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileFilterOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-md bg-white h-full shadow-2xl p-5 overflow-y-auto flex flex-col gap-5 z-10">
            <div className="flex items-center justify-between pb-3 border-b border-black/[0.08]">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="size-4 text-[#163300]" />
                <h3 className="font-bold text-base text-[#163300]">Фильтры</h3>
                {totalActiveFilters > 0 && (
                  <span className="size-5 rounded-full bg-[#163300] text-white text-[11px] font-bold flex items-center justify-center">
                    {totalActiveFilters}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="size-8 rounded-full flex items-center justify-center text-[#868685] hover:bg-black/5"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            {/* Filter tags in drawer */}
            <div className="flex-1 overflow-y-auto flex flex-col gap-4 min-h-0 pr-1">
              {renderSidebarFilters()}
            </div>

            {/* Safety badge in drawer */}
            <div className="pt-2 shrink-0">
              <div className="flex items-start gap-2 bg-[#f8f7f1] rounded-xl p-3 border border-black/[0.06] text-[11px] text-[#454745] leading-relaxed select-none">
                <ShieldCheck className="size-4 shrink-0 text-emerald-800 mt-0.5" />
                <span>
                  Все вакансии проверены модераторами Jobyte и имеют прямое подтверждение от нанимающих команд.
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-black/[0.08] flex items-center gap-2 shrink-0">
              {totalActiveFilters > 0 && (
                <Button
                  variant="outline"
                  onClick={handleResetAllFilters}
                  className="flex-1 text-xs"
                >
                  Сбросить
                </Button>
              )}
              <Button
                variant="default"
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 text-xs font-semibold"
              >
                Показать ({filteredVacancies.length})
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Screen 2: Detailed Vacancy Modal */}
      <VacancyModal
        isOpen={Boolean(detailVacancy)}
        vacancy={detailVacancy}
        onClose={() => setDetailVacancy(null)}
        onApplyClick={(v) => {
          setDetailVacancy(null)
          setApplyVacancy(v)
        }}
      />

      {/* Screen 3: Direct Application & HR Contacts Modal */}
      <DirectApplyModal
        isOpen={Boolean(applyVacancy)}
        vacancy={applyVacancy}
        onClose={() => setApplyVacancy(null)}
      />

      {/* Navigation Modal Drawer */}
      <NavigationModal
        isOpen={isNavOpen}
        onClose={() => setIsNavOpen(false)}
        onNavigate={(sec) => {
          if (sec === "Главная") router.push("/")
          else if (sec === "Менторы") router.push("/mentors")
          else if (sec === "Компании") router.push("/companies")
          else if (sec.includes("Рекрутер") || sec.includes("B2B")) router.push("/recruiters")
        }}
      />

      {/* Pro Modal */}
      <ProModal
        isOpen={isProModalOpen}
        onClose={() => setIsProModalOpen(false)}
      />

      {/* Country Selector Modal */}
      <CountrySelectorModal
        isOpen={isCountryModalOpen}
        onClose={() => setIsCountryModalOpen(false)}
        selectedCountries={selectedLocations}
        onSelect={setSelectedLocations}
      />
    </div>
  )
}

export default function VacanciesPage() {
  return (
    <Suspense fallback={null}>
      <VacanciesContent />
    </Suspense>
  )
}

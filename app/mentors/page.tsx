"use client"

import React, { useState, useMemo } from "react"
import Link from "@/src/lib/next-link"
import { MENTORS_DATA, MENTOR_SPECIALIZATIONS, Mentor } from "./data"
import { MentorBookingModal } from "./MentorBookingModal"
import { Header } from "../components/Header"
import { NavigationModal } from "../components/NavigationModal"
import { AstryxSortDropdown, SortOption } from "../components/AstryxSortDropdown"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Search,
  ArrowUpRight,
  ShieldCheck,
  Check,
  X,
  Sparkles,
  MapPin,
  Calendar,
  MessageSquare,
  HelpCircle,
  FileText,
  Rocket,
  UserPlus,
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
  count?: string | number
  isActive: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer select-none w-full ${
        isActive
          ? "bg-[#163300] text-white border-[#163300] font-semibold shadow-xs"
          : "bg-white text-[#163300] border-black/[0.08] hover:border-[#163300]/40 hover:bg-[#f6f8f6] shadow-2xs"
      }`}
    >
      <span className="truncate">{label}</span>
      {count !== undefined && (
        <span
          className={`text-[11px] px-1.5 py-0.5 rounded-md font-bold shrink-0 transition-colors ${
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

const MENTOR_SORT_OPTIONS: SortOption<string>[] = [
  { value: "popular", label: "По популярности" },
  { value: "rating", label: "По рейтингу" },
  { value: "price_asc", label: "Сначала недорогие" },
  { value: "price_desc", label: "Сначала премиальные" },
]

export default function MentorsPage() {
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSpec, setSelectedSpec] = useState("all")
  const [sortOption, setSortOption] = useState<string>("popular")
  const [bookingMentor, setBookingMentor] = useState<Mentor | null>(null)
  const [visibleCount, setVisibleCount] = useState(6)

  // Modals for FAQ and CTA
  const [activeInfoModal, setActiveInfoModal] = useState<"how-it-works" | "become-mentor" | "contract" | "find-mentor" | null>(null)

  // Form states inside become-mentor modal
  const [becomeForm, setBecomeForm] = useState({ name: "", telegram: "", role: "", company: "" })
  const [becomeSubmitted, setBecomeSubmitted] = useState(false)

  // Filter & Search Logic
  const filteredMentors = useMemo(() => {
    return MENTORS_DATA.filter((mentor) => {
      // Specialization match
      if (selectedSpec !== "all") {
        if (mentor.specialization !== selectedSpec && !mentor.tags.some(t => t.toLowerCase().includes(selectedSpec))) {
          return false
        }
      }

      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim()
        const matchName = mentor.name.toLowerCase().includes(q)
        const matchRole = mentor.role.toLowerCase().includes(q)
        const matchCompany = mentor.company.toLowerCase().includes(q)
        const matchBio = mentor.bio.toLowerCase().includes(q)
        const matchTags = mentor.tags.some((t) => t.toLowerCase().includes(q))
        if (!matchName && !matchRole && !matchCompany && !matchBio && !matchTags) {
          return false
        }
      }

      return true
    }).sort((a, b) => {
      if (sortOption === "price_asc") return a.priceNumber - b.priceNumber
      if (sortOption === "price_desc") return b.priceNumber - a.priceNumber
      if (sortOption === "rating") return b.rating - a.rating
      // default: popular (menteesCount)
      return b.menteesCount - a.menteesCount
    })
  }, [selectedSpec, searchQuery, sortOption])

  const displayedMentors = filteredMentors.slice(0, visibleCount)
  const hasMore = visibleCount < filteredMentors.length

  return (
    <div className="min-h-screen w-full bg-[#f8f7f1] text-[#163300] relative overflow-x-hidden flex flex-col selection:bg-[#9fe870] selection:text-[#163300]">
      {/* Background Texture Overlay */}
      <div className="fixed inset-0 mix-blend-overlay opacity-50 pointer-events-none z-0">
        <img
          src="/assets/9ff3d.png"
          alt=""
          className="w-full h-full object-cover block"
        />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-[1440px] xl:max-w-[1560px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 pt-3 sm:pt-4 pb-20 flex flex-col gap-6 sm:gap-8">
        {/* Universal Header (Brand Logo on left, Menu on right) */}
        <Header activePage="mentors" onOpenMenu={() => setIsNavOpen(true)} />

        {/* Global Navigation Search Bar matching standard */}
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-[#163300]/60 pointer-events-none z-10" />
          <Input
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setVisibleCount(6)
            }}
            placeholder="Поиск ментора по имени, компании (Яндекс, Т-Банк, VK), должности или навыку..."
            className="w-full h-12 sm:h-14 pl-12 pr-12 rounded-2xl bg-white border-black/[0.08] shadow-xs text-sm sm:text-base text-[#163300] placeholder:text-[#163300]/40 focus-visible:ring-2 focus-visible:ring-[#163300] transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 size-7 rounded-full bg-black/[0.05] hover:bg-black/[0.1] flex items-center justify-center text-[#163300] transition-colors"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* ================= HERO SECTION ================= */}
        <div className="flex flex-col gap-3 pt-2">
          <div className="inline-flex items-center gap-2 self-start bg-white px-3 py-1.5 rounded-full border border-black/[0.08] shadow-2xs">
            <span className="text-base">🏆</span>
            <span className="text-xs font-semibold text-[#163300] tracking-wide uppercase">
              Jobyte Mentors Hub
            </span>
          </div>

          <h1 className="font-['Inter:Bold'] font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight text-[#163300] flex flex-wrap items-center gap-2 sm:gap-3">
            <span>Знания.</span>
            <span className="bg-[#9fe870] px-3 sm:px-4 py-0.5 sm:py-1 rounded-2xl text-[#163300] inline-block shadow-xs">
              Навыки.
            </span>
            <span>Результат.</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[#163300]/70 max-w-3xl leading-relaxed">
            Практикующие эксперты, тимлиды и архитекторы из ведущих IT-компаний. Индивидуальный разбор портфолио, System Design, симуляция собеседований и помощь в закрытии оффера.
          </p>
        </div>

        {/* ================= CATALOG LAYOUT (2 Columns) ================= */}
        <div className="w-full flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          {/* ================= LEFT SIDEBAR (Filter & CTA) ================= */}
          <aside className="w-full lg:w-[310px] xl:w-[332px] shrink-0 flex flex-col gap-5">
            {/* 1. Блок: Специализации */}
            <div className="bg-white rounded-3xl p-5 border border-black/[0.08] shadow-xs flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-base text-[#163300]">Специализации</span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-[#163300] text-[#9fe870]">
                  82
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                {MENTOR_SPECIALIZATIONS.map((spec) => (
                  <FilterTagPill
                    key={spec.id}
                    label={spec.label}
                    count={spec.count}
                    isActive={selectedSpec === spec.id}
                    onClick={() => {
                      setSelectedSpec(spec.id)
                      setVisibleCount(6)
                    }}
                  />
                ))}
              </div>
            </div>

            {/* 2. Блок: FAQ / Ссылки */}
            <div className="bg-white rounded-3xl p-5 border border-black/[0.08] shadow-xs flex flex-col gap-3">
              <div className="flex items-center gap-2 text-[#163300]">
                <HelpCircle className="size-4 text-[#163300]/60" />
                <span className="font-bold text-base">FAQ</span>
              </div>

              <div className="flex flex-col text-sm">
                <button
                  type="button"
                  onClick={() => setActiveInfoModal("become-mentor")}
                  className="flex items-center justify-between py-2.5 text-[#163300] hover:text-black font-medium transition-colors group text-left cursor-pointer"
                >
                  <span>Стать ментором?</span>
                  <ArrowUpRight className="size-4 text-[#163300]/40 group-hover:text-[#163300] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </button>

                <div className="border-t border-black/[0.08]" />

                <button
                  type="button"
                  onClick={() => setActiveInfoModal("how-it-works")}
                  className="flex items-center justify-between py-2.5 text-[#163300] hover:text-black font-medium transition-colors group text-left cursor-pointer"
                >
                  <span>Как это работает?</span>
                  <ArrowUpRight className="size-4 text-[#163300]/40 group-hover:text-[#163300] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </button>

                <div className="border-t border-black/[0.08]" />

                <button
                  type="button"
                  onClick={() => setActiveInfoModal("contract")}
                  className="flex items-center justify-between py-2.5 text-[#163300] hover:text-black font-medium transition-colors group text-left cursor-pointer"
                >
                  <span>Договор с менторами</span>
                  <ArrowUpRight className="size-4 text-[#163300]/40 group-hover:text-[#163300] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </button>
              </div>
            </div>

            {/* 3. Блок: CTA Карточка ("Не знаешь кого выбрать?") */}
            <div className="bg-[#163300] text-white rounded-3xl p-6 border border-[#163300] shadow-xs flex flex-col gap-4 relative overflow-hidden">
              <div className="flex flex-col gap-2">
                <h3 className="font-bold text-lg sm:text-xl text-white leading-snug">
                  Не знаешь кого выбрать? Вопросы?
                </h3>
                <p className="text-xs text-[#9fe870] font-medium leading-relaxed">
                  Не стесняйся — поможем определиться с наставником под твою конкретную цель.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveInfoModal("find-mentor")}
                  className="w-full h-12 bg-[#9fe870] hover:bg-[#8bd85c] text-[#163300] font-bold text-sm rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer active:scale-[0.98]"
                >
                  <Sparkles className="size-4" />
                  <span>Подобрать ментора</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveInfoModal("become-mentor")}
                  className="w-full h-12 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm rounded-2xl border border-white/20 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <Rocket className="size-4 text-[#9fe870]" />
                  <span>Стать ментором</span>
                </button>
              </div>
            </div>
          </aside>

          {/* ================= RIGHT COLUMN (Mentors Grid) ================= */}
          <main className="flex-1 w-full flex flex-col gap-5 min-w-0">
            {/* Top Bar: Results count & Sort dropdown */}
            <div className="w-full bg-white rounded-2xl p-4 border border-black/[0.08] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm sm:text-base text-[#163300]">
                  Найдено менторов:
                </span>
                <span className="px-2.5 py-0.5 rounded-lg bg-[#9fe870] text-[#163300] text-xs font-bold">
                  {filteredMentors.length}
                </span>
                {selectedSpec !== "all" && (
                  <button
                    type="button"
                    onClick={() => setSelectedSpec("all")}
                    className="text-xs text-[#163300]/60 hover:text-[#163300] underline ml-2 cursor-pointer"
                  >
                    Сбросить фильтр
                  </button>
                )}
              </div>

              <div className="w-full sm:w-auto">
                <AstryxSortDropdown
                  value={sortOption}
                  onChange={(val) => setSortOption(val)}
                  options={MENTOR_SORT_OPTIONS}
                  label="Сортировка"
                />
              </div>
            </div>

            {/* Empty State */}
            {displayedMentors.length === 0 && (
              <div className="w-full bg-white rounded-3xl p-10 border border-black/[0.08] shadow-xs text-center flex flex-col items-center justify-center gap-4">
                <div className="size-16 rounded-full bg-[#f8f7f1] flex items-center justify-center text-2xl">
                  🔍
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                  <h3 className="font-bold text-lg text-[#163300]">Менторы не найдены</h3>
                  <p className="text-sm text-[#163300]/60">
                    Попробуйте изменить поисковый запрос или выбрать другую специализацию в меню слева.
                  </p>
                </div>
                <Button
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedSpec("all")
                  }}
                  className="bg-[#163300] text-white hover:bg-[#163300]/90 rounded-xl text-xs font-semibold px-4 h-9"
                >
                  Показать всех менторов
                </Button>
              </div>
            )}

            {/* Mentors Grid: 3 columns on desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {displayedMentors.map((mentor) => (
                <article
                  key={mentor.id}
                  className="bg-white rounded-3xl border border-black/[0.08] p-5 shadow-xs flex flex-col justify-between hover:shadow-md hover:border-black/20 transition-all duration-200 group relative"
                >
                  <div className="flex flex-col gap-4">
                    {/* Big Square Mentor Photo (Link opens in new tab) */}
                    <Link
                      href={`/mentors/${mentor.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="aspect-square w-full rounded-2xl overflow-hidden bg-[#f2f5f4] border border-black/[0.06] relative block group/photo cursor-pointer"
                    >
                      <img
                        src={mentor.avatar}
                        alt={mentor.name}
                        className="w-full h-full object-cover group-hover/photo:scale-105 transition-transform duration-300 block"
                      />
                      {mentor.isOnline && (
                        <div className="absolute top-3 right-3 bg-[#9fe870] text-[#163300] text-[11px] font-bold px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                          <span className="size-1.5 rounded-full bg-[#163300] animate-pulse" />
                          <span>Онлайн</span>
                        </div>
                      )}
                      {mentor.badge && (
                        <div className="absolute bottom-3 left-3 bg-[#163300] text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg shadow-xs">
                          {mentor.badge.text}
                        </div>
                      )}
                    </Link>

                    {/* Mentor Name and Badges */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={`/mentors/${mentor.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-lg sm:text-xl text-[#163300] hover:underline transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>{mentor.name}</span>
                          <ShieldCheck className="size-4.5 text-[#163300] shrink-0" />
                        </Link>
                      </div>

                      {/* Tags row */}
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#f8f7f1] text-[#163300] border border-black/[0.06]">
                          {mentor.role}
                        </span>
                        <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#f8f7f1] text-[#163300] border border-black/[0.06]">
                          {mentor.specializationLabel}
                        </span>
                        <span className="text-xs font-medium px-2 py-1 rounded-lg bg-[#f8f7f1] text-[#163300] border border-black/[0.06] flex items-center gap-1">
                          <MapPin className="size-3 text-[#163300]/60" />
                          <span>{mentor.location}</span>
                        </span>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-black/[0.08]" />

                    {/* Company Experience Logos */}
                    <div className="flex items-center gap-2">
                      {mentor.companyLogos && mentor.companyLogos.length > 0 ? (
                        mentor.companyLogos.map((logo, idx) => (
                          <div
                            key={idx}
                            className="size-9 rounded-full bg-[#f8f7f1] border border-black/[0.06] flex items-center justify-center p-1.5 shrink-0"
                            title={mentor.company}
                          >
                            <img
                              src={logo}
                              alt=""
                              className="w-full h-full object-contain block"
                            />
                          </div>
                        ))
                      ) : (
                        <span className="text-xs font-semibold text-[#163300]/70">
                          {mentor.company}
                        </span>
                      )}
                    </div>

                    {/* Bio excerpt */}
                    <p className="text-xs sm:text-sm text-[#0f172a]/80 line-clamp-3 leading-relaxed">
                      {mentor.bio}
                    </p>
                  </div>

                  {/* Actions footer */}
                  <div className="flex flex-col gap-2 pt-4 mt-2 border-t border-black/[0.08]">
                    {/* View Profile Button (Opens in NEW TAB as requested) */}
                    <Link
                      href={`/mentors/${mentor.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-12 bg-[#9fe870] hover:bg-[#8bd85c] text-[#163300] font-bold text-sm rounded-2xl flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer active:scale-[0.98]"
                    >
                      <span>Смотреть профиль</span>
                      <ArrowUpRight className="size-4" />
                    </Link>

                    {/* Price and Zoom booking trigger */}
                    <button
                      type="button"
                      onClick={() => setBookingMentor(mentor)}
                      className="w-full h-11 bg-[#f8f7f1] hover:bg-[#eef2ec] text-[#163300] font-medium text-xs rounded-2xl flex items-center justify-center border border-black/[0.06] transition-all cursor-pointer"
                    >
                      <span>{mentor.priceZoom || `${mentor.price} / час занятия в Zoom`}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Show More Button */}
            {hasMore && (
              <div className="w-full flex justify-center pt-4">
                <Button
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="bg-white hover:bg-[#f6f8f6] text-[#163300] font-bold text-sm border border-black/[0.12] rounded-2xl px-8 h-12 shadow-xs transition-all"
                >
                  Показать больше
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ================= MODAL: Fast Booking ================= */}
      <MentorBookingModal
        isOpen={Boolean(bookingMentor)}
        onClose={() => setBookingMentor(null)}
        mentor={bookingMentor}
      />

      {/* ================= MODAL: Navigation Drawer ================= */}
      <NavigationModal isOpen={isNavOpen} onClose={() => setIsNavOpen(false)} />

      {/* ================= MODAL: FAQ & CTA Details ================= */}
      {activeInfoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-black/[0.08] shadow-2xl p-6 sm:p-8 max-w-lg w-full relative flex flex-col gap-4 text-[#163300]">
            <button
              type="button"
              onClick={() => {
                setActiveInfoModal(null)
                setBecomeSubmitted(false)
              }}
              className="absolute top-5 right-5 size-8 rounded-full bg-[#f8f7f1] hover:bg-black/[0.08] flex items-center justify-center text-[#163300] transition-colors cursor-pointer"
            >
              <X className="size-4" />
            </button>

            {/* 1. Modal: How it works */}
            {activeInfoModal === "how-it-works" && (
              <>
                <div className="flex items-center gap-2">
                  <div className="size-10 rounded-2xl bg-[#9fe870]/30 flex items-center justify-center text-[#163300]">
                    <HelpCircle className="size-5" />
                  </div>
                  <h3 className="font-bold text-xl text-[#163300]">Как работает менторство?</h3>
                </div>

                <div className="flex flex-col gap-3 text-sm text-[#0f172a]/80 py-2">
                  <div className="flex items-start gap-3">
                    <span className="size-6 rounded-full bg-[#163300] text-white flex items-center justify-center text-xs font-bold shrink-0">1</span>
                    <p><strong>Выбор ментора</strong>: выберите эксперта по специализации, стеку или компании и нажмите «Записаться».</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="size-6 rounded-full bg-[#163300] text-white flex items-center justify-center text-xs font-bold shrink-0">2</span>
                    <p><strong>Безопасная сделка</strong>: средства резервируются на платформе до проведения созвона в Zoom.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="size-6 rounded-full bg-[#163300] text-white flex items-center justify-center text-xs font-bold shrink-0">3</span>
                    <p><strong>1:1 Консультация</strong>: 60–90 минут плотной работы, запись встречи и персональный план действий.</p>
                  </div>
                </div>

                <Button
                  onClick={() => setActiveInfoModal(null)}
                  className="w-full h-11 bg-[#163300] text-white rounded-xl font-semibold"
                >
                  Понятно, спасибо!
                </Button>
              </>
            )}

            {/* 2. Modal: Become a mentor */}
            {activeInfoModal === "become-mentor" && (
              <>
                <div className="flex items-center gap-2">
                  <div className="size-10 rounded-2xl bg-[#9fe870]/30 flex items-center justify-center text-[#163300]">
                    <UserPlus className="size-5" />
                  </div>
                  <h3 className="font-bold text-xl text-[#163300]">Стать ментором в Jobyte</h3>
                </div>

                {becomeSubmitted ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-900 text-sm flex flex-col gap-2">
                    <div className="font-bold flex items-center gap-1.5">
                      <Check className="size-4 text-emerald-700" />
                      <span>Заявка успешно отправлена!</span>
                    </div>
                    <p>Наша команда проверит ваш профиль и свяжется в Telegram в течение 24 часов.</p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      setBecomeSubmitted(true)
                    }}
                    className="flex flex-col gap-3 text-sm"
                  >
                    <p className="text-xs text-[#0f172a]/70">
                      Мы приглашаем Senior, Lead инженеров, дизайнеров и CPO с практическим опытом от 4+ лет.
                    </p>

                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-[#163300]">Ваше имя и фамилия*</label>
                      <Input
                        required
                        value={becomeForm.name}
                        onChange={(e) => setBecomeForm({ ...becomeForm, name: e.target.value })}
                        placeholder="Алексей Смирнов"
                        className="rounded-xl h-10"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-[#163300]">Telegram (@username)*</label>
                      <Input
                        required
                        value={becomeForm.telegram}
                        onChange={(e) => setBecomeForm({ ...becomeForm, telegram: e.target.value })}
                        placeholder="@alex_lead"
                        className="rounded-xl h-10"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-[#163300]">Должность</label>
                        <Input
                          value={becomeForm.role}
                          onChange={(e) => setBecomeForm({ ...becomeForm, role: e.target.value })}
                          placeholder="Lead Go Engineer"
                          className="rounded-xl h-10"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-[#163300]">Компания</label>
                        <Input
                          value={becomeForm.company}
                          onChange={(e) => setBecomeForm({ ...becomeForm, company: e.target.value })}
                          placeholder="Т-Банк / Яндекс"
                          className="rounded-xl h-10"
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-11 bg-[#9fe870] hover:bg-[#8bd85c] text-[#163300] font-bold rounded-xl mt-2"
                    >
                      Отправить заявку
                    </Button>
                  </form>
                )}
              </>
            )}

            {/* 3. Modal: Contract */}
            {activeInfoModal === "contract" && (
              <>
                <div className="flex items-center gap-2">
                  <div className="size-10 rounded-2xl bg-[#9fe870]/30 flex items-center justify-center text-[#163300]">
                    <FileText className="size-5" />
                  </div>
                  <h3 className="font-bold text-xl text-[#163300]">Договор с менторами</h3>
                </div>

                <div className="text-xs text-[#0f172a]/80 leading-relaxed flex flex-col gap-2 max-h-60 overflow-y-auto pr-2 border-y border-black/[0.08] py-3">
                  <p>1. <strong>Предмет соглашения</strong>: Jobyte предоставляет платформу для размещения экспертных профилей менторов и приема заявок от соискателей.</p>
                  <p>2. <strong>Комиссия сервиса</strong>: Платформа взимает фиксированную комиссию 20% с каждой завершенной и подтвержденной консультации.</p>
                  <p>3. <strong>Гарантии качества</strong>: Ментор обязуется провести оплаченную сессию в согласованное время в формате видеоконференции (Zoom/Google Meet).</p>
                  <p>4. <strong>Безопасность данных</strong>: Стороны обязуются соблюдать конфиденциальность проектных данных и условий офферов.</p>
                </div>

                <Button
                  onClick={() => setActiveInfoModal(null)}
                  className="w-full h-11 bg-[#163300] text-white rounded-xl font-semibold"
                >
                  Закрыть
                </Button>
              </>
            )}

            {/* 4. Modal: Find a mentor assistance */}
            {activeInfoModal === "find-mentor" && (
              <>
                <div className="flex items-center gap-2">
                  <div className="size-10 rounded-2xl bg-[#9fe870]/30 flex items-center justify-center text-[#163300]">
                    <Sparkles className="size-5" />
                  </div>
                  <h3 className="font-bold text-xl text-[#163300]">Бесплатный подбор ментора</h3>
                </div>

                <p className="text-sm text-[#0f172a]/80">
                  Напишите нашему карьерному координатору в Telegram — мы бесплатно сопоставим ваш запрос, стек и бюджет с подходящим наставником за 15 минут.
                </p>

                <div className="flex flex-col gap-2.5 pt-2">
                  <a
                    href="https://t.me/jobyte_support"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-11 bg-[#9fe870] hover:bg-[#8bd85c] text-[#163300] font-bold text-sm rounded-xl flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="size-4" />
                    <span>Написать координатору (@jobyte_support)</span>
                  </a>

                  <Button
                    variant="outline"
                    onClick={() => setActiveInfoModal(null)}
                    className="w-full h-11 rounded-xl"
                  >
                    Вернуться к каталогу
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

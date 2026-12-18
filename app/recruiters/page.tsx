"use client"

import React, { useState, useMemo } from "react"
import Link from "@/src/lib/next-link"
import { Header } from "../components/Header"
import { NavigationModal } from "../components/NavigationModal"
import { AstryxSortDropdown, SortOption } from "../components/AstryxSortDropdown"
import { TELEGRAM_CHANNELS, SPECIALIZATION_FILTERS, TelegramChannel } from "./channelsData"
import { RECRUITERS_DATA, Recruiter } from "./data"
import { PlacementModal } from "./PlacementModal"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Search,
  Check,
  Sparkles,
  ChevronRight,
  ExternalLink,
  MessageSquare,
  SlidersHorizontal,
  Send,
  Users,
  ShieldCheck,
  Star,
  Award,
  Zap,
  ArrowUpRight,
  Radio,
  Layers,
  TrendingUp,
} from "lucide-react"

const RECRUITER_SPEC_OPTIONS: SortOption[] = [
  { value: "all", label: "Все специализации" },
  { value: "dev", label: "Разработка (Dev / DevOps)" },
  { value: "executive", label: "Executive Search / C-Level" },
  { value: "gamedev", label: "GameDev" },
  { value: "fintech", label: "Fintech" },
  { value: "ai", label: "AI / Data" },
]

export default function RecruitersPage() {
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<"channels" | "recruiters">("channels")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchChannelQuery, setSearchChannelQuery] = useState("")

  // Modal State
  const [isPlacementOpen, setIsPlacementOpen] = useState(false)
  const [selectedChannelForPlacement, setSelectedChannelForPlacement] = useState<TelegramChannel | null>(null)
  const [placementType, setPlacementType] = useState<"digest" | "post" | "package">("post")

  // Recruiter Directory Filters (preserved)
  const [recruiterSearch, setRecruiterSearch] = useState("")
  const [recruiterSpec, setRecruiterSpec] = useState<string>("all")

  // Filtered Telegram Channels
  const filteredChannels = useMemo(() => {
    return TELEGRAM_CHANNELS.filter((ch) => {
      if (selectedCategory !== "all" && ch.category !== selectedCategory) {
        return false
      }
      if (searchChannelQuery.trim() !== "") {
        const q = searchChannelQuery.toLowerCase()
        const matchName = ch.name.toLowerCase().includes(q)
        const matchHandle = ch.handle.toLowerCase().includes(q)
        const matchCat = ch.categoryLabel.toLowerCase().includes(q)
        if (!matchName && !matchHandle && !matchCat) return false
      }
      return true
    })
  }, [selectedCategory, searchChannelQuery])

  // Filtered Recruiters Directory
  const filteredRecruiters = useMemo(() => {
    return RECRUITERS_DATA.filter((r) => {
      if (recruiterSpec !== "all" && r.specialization !== recruiterSpec) {
        return false
      }
      if (recruiterSearch.trim() !== "") {
        const q = recruiterSearch.toLowerCase()
        const matchName = r.name.toLowerCase().includes(q)
        const matchRole = r.role.toLowerCase().includes(q)
        const matchCompany = r.company.toLowerCase().includes(q)
        if (!matchName && !matchRole && !matchCompany) return false
      }
      return true
    })
  }, [recruiterSpec, recruiterSearch])

  const handleOpenPlacement = (channel: TelegramChannel | null, type: "digest" | "post" | "package" = "post") => {
    setSelectedChannelForPlacement(channel)
    setPlacementType(type)
    setIsPlacementOpen(true)
  }

  return (
    <div className="min-h-screen w-full bg-[#f2f5f4] text-[#163300] relative overflow-x-hidden flex flex-col selection:bg-[#9fe870] selection:text-[#163300]">
      {/* Background Noise Texture Overlay */}
      <div className="fixed inset-0 mix-blend-overlay opacity-60 pointer-events-none z-0">
        <img
          src="/assets/recruiters/noise-texture.png"
          alt=""
          className="w-full h-full object-cover block"
        />
      </div>

      {/* Main Wide Container */}
      <div className="relative z-10 w-full max-w-[1720px] 2xl:max-w-[1840px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 pt-3 sm:pt-4 pb-24 flex flex-col gap-10 sm:gap-14">
        {/* Universal Astryx Header: Strictly Logo & Menu */}
        <Header activePage="b2b" onOpenMenu={() => setIsNavOpen(true)} />

        {/* ================= HERO SECTION (Strictly matching Figma Top 625x120) ================= */}
        <section className="w-full flex flex-col items-center justify-center text-center pt-2 sm:pt-4 pb-2 gap-2.5 sm:gap-3.5 select-none">
          {/* H1 Heading */}
          <h1 className="font-['Inter:Semi_Bold'] font-semibold text-2xl sm:text-4xl md:text-5xl lg:text-[48px] leading-[1.15] text-[#163300] tracking-[-0.5px] flex items-center justify-center flex-wrap gap-x-3 sm:gap-x-4 gap-y-2">
            <span>Talent.</span>

            {/* Mouse Cursor Pill */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#163300] text-white text-xs font-semibold shadow-xs hover:scale-105 transition-transform">
              <img
                src="/assets/recruiters/icon-cursor.svg"
                alt=""
                className="size-4 shrink-0"
              />
              <span className="hidden sm:inline">Smart Match</span>
            </span>

            {/* Match with hand-drawn lime curve */}
            <span className="relative inline-block px-1">
              <span>Match.</span>
              <img
                src="/assets/recruiters/underline-accent.svg"
                alt=""
                className="absolute -bottom-1.5 sm:-bottom-2.5 left-0 w-full h-auto pointer-events-none"
              />
            </span>

            <span>Growth.</span>
          </h1>

          {/* Subtitle */}
          <p className="font-['Inter:Regular'] font-normal text-xs sm:text-sm md:text-base text-[#868685] max-w-2xl mx-auto leading-relaxed">
            Jobyte собирает вакансии и кандидатов из IT и Digital в одном месте — без лишнего шума и нерелевантных откликов.
          </p>
        </section>

        {/* ================= FRAME 1261154394 — CARD 1: ECOSYSTEM & BENTO METRICS ================= */}
        <section className="w-full bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 md:p-10 lg:p-12 border border-black/[0.08] shadow-xs relative overflow-hidden flex flex-col gap-8 sm:gap-10">
          {/* Top Row: Logos & Value Proposition Badges */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 w-full">
            {/* Left: Partner Companies Box */}
            <div className="bg-[#163300] text-white rounded-2xl px-5 py-3.5 flex items-center gap-2.5 sm:gap-3.5 shadow-sm shrink-0 w-full lg:w-auto justify-center">
              <span className="text-xs uppercase font-bold tracking-wider text-white/60 mr-1 hidden sm:inline">
                Партнёры:
              </span>
              <div className="flex items-center gap-2">
                <span className="size-8 sm:size-9 rounded-xl bg-[#9fe870] text-[#163300] font-black text-xs sm:text-sm flex items-center justify-center shadow-xs">
                  Я
                </span>
                <span className="size-8 sm:size-9 rounded-xl bg-[#9fe870] text-[#163300] font-black text-xs sm:text-sm flex items-center justify-center shadow-xs">
                  С
                </span>
                <span className="size-8 sm:size-9 rounded-xl bg-[#9fe870] text-[#163300] font-black text-xs sm:text-sm flex items-center justify-center shadow-xs">
                  Т
                </span>
                <span className="size-8 sm:size-9 rounded-xl bg-[#9fe870] text-[#163300] font-black text-xs sm:text-sm flex items-center justify-center shadow-xs">
                  VK
                </span>
              </div>
            </div>

            {/* Middle Left: "Быстрые Отклики" Pill */}
            <div className="bg-[#f2f5f4] border border-black/[0.06] rounded-2xl px-6 py-3.5 flex flex-col items-center sm:items-start text-center sm:text-left shrink-0">
              <span className="text-xs uppercase font-bold tracking-wider text-[#868685]">
                Быстрые
              </span>
              <span className="text-xl sm:text-2xl font-black text-[#163300]">
                Отклики
              </span>
            </div>

            {/* Center Hero Photo Mask / Curved Frame */}
            <div className="relative size-28 sm:size-32 md:size-36 shrink-0 rounded-3xl overflow-hidden border-2 border-black/[0.06] shadow-sm bg-[#484ce6]/10">
              <img
                src="/assets/recruiters/hero-illustration.png"
                alt="Jobyte Platform"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Middle Right: "Подбор Персонала" Pill */}
            <div className="bg-[#f2f5f4] border border-black/[0.06] rounded-2xl px-6 py-3.5 flex flex-col items-center sm:items-start text-center sm:text-left shrink-0">
              <span className="text-xs uppercase font-bold tracking-wider text-[#868685]">
                Подбор
              </span>
              <span className="text-xl sm:text-2xl font-black text-[#163300]">
                Персонала
              </span>
            </div>
          </div>

          {/* Divider Line */}
          <div className="w-full h-px bg-black/[0.08]" />

          {/* "О проекте" Content Block */}
          <div className="flex flex-col md:flex-row items-start justify-between gap-6 md:gap-12 w-full">
            {/* Left Label */}
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#163300]/70 shrink-0">
              <img
                src="/assets/recruiters/icon-about.svg"
                alt=""
                className="size-5 shrink-0"
              />
              <span>О проекте</span>
            </div>

            {/* Right Detailed Description */}
            <p className="text-sm sm:text-base text-[#163300]/90 leading-relaxed font-normal max-w-4xl">
              Мы стремимся полностью раскрыть потенциал найма для наших клиентов с помощью умных HR-решений и экосистемных интеграций. Помогая работодателям выбрать лучшие стратегии продвижения вакансий и предлагая удобные, конвертящие страницы, мы превращаем Jobyte в лидера рынка подбора персонала. Наша ключевая экспертиза — создание удобных карьерных инструментов, развитие джоб-борда, целевое распределение трафика соискателей, автоматизация откликов и аналитика найма.
            </p>
          </div>

          {/* 3 Metric Cards Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 w-full">
            {/* Metric Card 1: Warm Yellow */}
            <div className="bg-[#ffeb69] rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[220px] text-[#163300] shadow-2xs relative overflow-hidden group hover:scale-[1.01] transition-transform">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider font-bold text-[#163300]/75">
                  Отклики
                </span>
                <Sparkles className="size-4 text-[#163300]/60" />
              </div>
              <div className="text-5xl sm:text-6xl font-black tracking-tight text-[#163300] my-3">
                93%
              </div>
              <p className="text-xs sm:text-sm font-medium leading-snug text-[#163300]/80">
                93% вакансий на Jobyte получают отклики. Публикуйте предложения и находите персонал быстрее!
              </p>
            </div>

            {/* Metric Card 2: Soft Mint with Illustration */}
            <div className="bg-[#f2f5f4] rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[220px] text-[#163300] border border-black/[0.06] relative overflow-hidden group hover:scale-[1.01] transition-transform">
              <div className="flex items-center justify-between relative z-10">
                <span className="text-xs uppercase tracking-wider font-bold text-[#868685]">
                  Посещаемость
                </span>
                <TrendingUp className="size-4 text-[#163300]/60" />
              </div>
              <div className="text-5xl sm:text-6xl font-black tracking-tight text-[#163300] my-3 relative z-10">
                190k+
              </div>
              <p className="text-xs sm:text-sm font-medium leading-snug text-[#163300]/80 relative z-10 max-w-[210px]">
                190k+ пользователей посещают сайт Jobyte каждый месяц.
              </p>
              {/* Overlay Graphic */}
              <div className="absolute right-0 bottom-0 w-36 sm:w-44 h-auto pointer-events-none opacity-85">
                <img
                  src="/assets/recruiters/traffic-stat-card.png"
                  alt=""
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Metric Card 3: Ivory Ecosystem */}
            <div className="bg-[#f8f7f1] rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[220px] text-[#163300] border border-black/[0.06] relative overflow-hidden group hover:scale-[1.01] transition-transform">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider font-bold text-[#868685]">
                  Подписчиков в экосистеме
                </span>
                <Users className="size-4 text-[#163300]/60" />
              </div>
              <div className="text-5xl sm:text-6xl font-black tracking-tight text-[#163300] my-3">
                250k+
              </div>
              <p className="text-xs sm:text-sm font-medium leading-snug text-[#163300]/80">
                Более 223 тысяч живых подписчиков во всех каналах Telegram-экосистемы.
              </p>
            </div>
          </div>
        </section>

        {/* ================= FRAME 1261154394 — CARD 2: INTERACTIVE B2B CATALOG ================= */}
        <section className="w-full bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 md:p-10 lg:p-12 border border-black/[0.08] shadow-xs relative overflow-hidden flex flex-col gap-8 sm:gap-10">
          {/* Top Heading: "КОГО ВЫ ХОТИТЕ НАЙТИ?" */}
          <div className="flex flex-col items-center justify-center text-center gap-3">
            <h2 className="flex items-center justify-center flex-wrap gap-x-2.5 sm:gap-x-3 gap-y-2 text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#163300]">
              <span>КОГО.</span>

              {/* 3 Avatars Cluster Bubble */}
              <span className="inline-flex items-center bg-[#9fe870] rounded-full p-1 border-2 border-white shadow-xs">
                <img
                  src="/assets/recruiters/client-avatar-1.png"
                  alt=""
                  className="size-7 sm:size-8 rounded-full object-cover border border-white"
                />
                <img
                  src="/assets/recruiters/client-avatar-2.png"
                  alt=""
                  className="size-7 sm:size-8 rounded-full object-cover border border-white -ml-2"
                />
                <img
                  src="/assets/recruiters/client-avatar-3.png"
                  alt=""
                  className="size-7 sm:size-8 rounded-full object-cover border border-white -ml-2"
                />
              </span>

              {/* ХОТИТЕ with lime underline */}
              <span className="relative inline-block px-1">
                <span>ХОТИТЕ</span>
                <img
                  src="/assets/recruiters/underline-accent.svg"
                  alt=""
                  className="absolute -bottom-1.5 sm:-bottom-2.5 left-0 w-full h-auto pointer-events-none"
                />
              </span>

              <span>НАЙТИ?</span>
            </h2>

            <p className="text-sm sm:text-base text-[#868685] max-w-lg mx-auto">
              Выберите целевое направление для мгновенного размещения вакансий в профильной аудитории.
            </p>
          </div>

          {/* Divider Line */}
          <div className="w-full h-px bg-black/[0.08]" />

          {/* Main 2-Column Catalog Layout */}
          <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8 w-full">
            {/* Left Sidebar: Specialization Filters & VIP CTA */}
            <div className="w-full lg:w-80 shrink-0 flex flex-col gap-6">
              {/* Category Filter List */}
              <div className="bg-white rounded-2xl border border-black/[0.08] p-2 flex flex-col divide-y divide-black/[0.06] shadow-2xs">
                {SPECIALIZATION_FILTERS.map((cat) => {
                  const isActive = selectedCategory === cat.id
                  const count =
                    cat.id === "all"
                      ? TELEGRAM_CHANNELS.length
                      : TELEGRAM_CHANNELS.filter((c) => c.category === cat.id).length

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full px-4 py-3 text-left flex items-center justify-between text-sm transition-all cursor-pointer rounded-xl ${
                        isActive
                          ? "bg-[#163300] text-white font-bold shadow-xs"
                          : "hover:bg-black/[0.03] text-[#163300] font-medium"
                      }`}
                    >
                      <span className="truncate">{cat.label}</span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            isActive
                              ? "bg-white/20 text-white font-bold"
                              : "bg-black/[0.05] text-[#868685]"
                          }`}
                        >
                          {count}
                        </span>
                        <div
                          className={`size-4 rounded-md border flex items-center justify-center transition-colors ${
                            isActive
                              ? "border-[#9fe870] bg-[#9fe870] text-[#163300]"
                              : "border-black/20 bg-white"
                          }`}
                        >
                          {isActive && <Check className="size-3 stroke-[3]" />}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* VIP & Partner CTA Box */}
              <div className="bg-[#163300] text-white rounded-2xl p-6 relative overflow-hidden flex flex-col gap-4 shadow-sm">
                {/* Background Noise */}
                <div className="absolute inset-0 mix-blend-overlay opacity-30 pointer-events-none">
                  <img
                    src="/assets/recruiters/noise-texture.png"
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="relative z-10 flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[#9fe870] animate-pulse" />
                  <span className="text-xs uppercase font-bold tracking-wider text-[#9fe870]">
                    Эксклюзив
                  </span>
                </div>

                <div className="relative z-10">
                  <h4 className="text-lg font-bold tracking-tight text-white leading-snug">
                    VIP - размещение & партнерские каналы
                  </h4>
                  <p className="text-xs text-white/70 mt-1 leading-relaxed">
                    Массовый подбор, кросс-постинг во всю сетку каналов и персональный аккаунт-менеджер.
                  </p>
                </div>

                <div className="relative z-10 flex flex-col gap-2.5 pt-1">
                  <Button
                    onClick={() => handleOpenPlacement(null, "package")}
                    className="w-full h-11 bg-[#9fe870] text-[#163300] hover:bg-[#b5f28d] font-bold text-xs rounded-xl shadow-xs"
                  >
                    Пакетные тарифы
                  </Button>
                  <a
                    href="https://t.me/jobyte_hr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-11 bg-[#8465de] text-white hover:bg-[#7252cb] font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    <ExternalLink className="size-3.5" />
                    <span>Партнерские каналы</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Main Grid: Telegram Channel Cards */}
            <div className="flex-1 min-w-0 w-full flex flex-col gap-4">
              {/* Search within channels */}
              <div className="flex items-center justify-between gap-3 w-full bg-[#f6f6f6] rounded-2xl px-4 py-2.5 border border-black/[0.06]">
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                  <Search className="size-4 text-[#868685] shrink-0" />
                  <input
                    type="text"
                    placeholder="Быстрый поиск по названию или специализации канала..."
                    value={searchChannelQuery}
                    onChange={(e) => setSearchChannelQuery(e.target.value)}
                    className="w-full bg-transparent text-sm text-[#163300] placeholder:text-[#868685] outline-none"
                  />
                </div>
                <span className="text-xs font-semibold text-[#868685] whitespace-nowrap shrink-0">
                  Каналов: <strong className="text-[#163300]">{filteredChannels.length}</strong>
                </span>
              </div>

              {/* Channels Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 w-full">
                {filteredChannels.map((channel) => (
                  <div
                    key={channel.id}
                    className="bg-[#f6f6f6] hover:bg-[#eeeeee] border border-black/[0.06] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 transition-all group shadow-2xs hover:shadow-xs"
                  >
                    {/* Top: Avatar, Name & External Link */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Colored badge */}
                        <div
                          className="size-10 sm:size-11 rounded-xl flex items-center justify-center shrink-0 font-black text-sm text-[#163300] shadow-xs"
                          style={{ backgroundColor: channel.badgeColor }}
                        >
                          TG
                        </div>
                        <div className="flex flex-col min-w-0">
                          <h4 className="font-bold text-base sm:text-lg text-[#163300] truncate group-hover:text-[#204403]">
                            {channel.name}
                          </h4>
                          <span className="text-xs text-[#868685] font-mono">
                            {channel.handle}
                          </span>
                        </div>
                      </div>

                      {/* External TG link */}
                      <a
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="size-8 rounded-full bg-white border border-black/10 hover:bg-[#163300] hover:text-white text-[#163300] flex items-center justify-center shrink-0 transition-colors cursor-pointer shadow-2xs"
                        title="Открыть канал в Telegram"
                      >
                        <ArrowUpRight className="size-4" />
                      </a>
                    </div>

                    {/* Middle: Details & Pricing */}
                    <div className="flex flex-col gap-2">
                      <p className="text-xs sm:text-sm text-[#454745] leading-relaxed">
                        {channel.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-black/[0.06] text-xs font-semibold text-[#163300]">
                          <Users className="size-3 text-[#868685]" />
                          <span>{channel.subscribers} читателей</span>
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#9fe870]/20 text-xs font-bold text-[#163300]">
                          Дайджест: {channel.digestPrice}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#163300]/10 text-xs font-bold text-[#163300]">
                          Пост: {channel.postPrice}
                        </span>
                      </div>
                    </div>

                    {/* Bottom: Action Button */}
                    <Button
                      onClick={() => handleOpenPlacement(channel, "post")}
                      variant="secondary"
                      className="w-full h-11 bg-white hover:bg-[#163300] hover:text-white border border-black/10 text-[#163300] font-semibold text-xs rounded-xl transition-all shadow-2xs group-hover:border-black/20"
                    >
                      Разместить здесь
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECONDARY SECTION: RECRUITERS & HEADHUNTERS DIRECTORY ================= */}
        <section className="w-full bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 md:p-10 border border-black/[0.08] shadow-xs flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-black/[0.06]">
            <div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#163300]" />
                <span className="text-xs uppercase font-bold tracking-wider text-[#868685]">
                  Каталог экспертов
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#163300] mt-1">
                Проверенные IT-рекрутеры & Агентства
              </h3>
            </div>

            {/* Counter */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#868685]">
                В базе: <strong className="text-[#163300]">{RECRUITERS_DATA.length}</strong> специалистов
              </span>
            </div>
          </div>

          {/* Quick search & filter for recruiters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2 relative">
              <input
                placeholder="Поиск рекрутеров по имени, компании или стеку..."
                value={recruiterSearch}
                onChange={(e) => setRecruiterSearch(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-xl text-sm bg-white border border-black/10 focus:outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300] placeholder:text-[#868685] text-[#163300] transition-all"
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#163300]/60 pointer-events-none z-10" />
            </div>
            <div className="flex items-center justify-end">
              <AstryxSortDropdown
                value={recruiterSpec}
                onChange={setRecruiterSpec}
                options={RECRUITER_SPEC_OPTIONS}
                label="Специализация"
                className="w-full"
              />
            </div>
          </div>

          {/* Recruiters Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredRecruiters.map((r) => (
              <div
                key={r.id}
                className="bg-[#f6f6f6] rounded-2xl p-5 border border-black/[0.06] flex flex-col justify-between gap-4 hover:border-black/15 transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={r.avatar}
                    alt={r.name}
                    className="size-12 rounded-xl object-cover shrink-0 border border-black/10"
                  />
                  <div className="flex flex-col min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h5 className="font-bold text-sm text-[#163300] truncate">
                        {r.name}
                      </h5>
                      {r.verified && (
                        <ShieldCheck className="size-3.5 text-[#163300] shrink-0" />
                      )}
                    </div>
                    <span className="text-xs text-[#868685] truncate">{r.role}</span>
                    <span className="text-xs font-medium text-[#163300]/80 mt-0.5 truncate">
                      {r.company}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#454745] line-clamp-2 leading-relaxed">
                  {r.about}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-black/[0.06] text-xs">
                  <div className="flex items-center gap-1 font-bold text-[#163300]">
                    <Star className="size-3.5 fill-[#ffeb69] text-[#163300]" />
                    <span>{r.rating.toFixed(2)}</span>
                    <span className="text-[#868685] font-normal">
                      ({r.reviewsCount})
                    </span>
                  </div>

                  <a
                    href={r.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#163300] text-white hover:bg-[#204403] font-semibold transition-colors"
                  >
                    <MessageSquare className="size-3" />
                    <span>Связаться</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Navigation Modal */}
      <NavigationModal isOpen={isNavOpen} onClose={() => setIsNavOpen(false)} />

      {/* B2B Placement Modal */}
      <PlacementModal
        isOpen={isPlacementOpen}
        onClose={() => setIsPlacementOpen(false)}
        channel={selectedChannelForPlacement}
        placementType={placementType}
      />
    </div>
  )
}

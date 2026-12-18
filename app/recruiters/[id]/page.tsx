"use client"

import React, { use, useState } from "react"
import { useRouter } from "@/src/lib/next-navigation"
import Link from "@/src/lib/next-link"
import { Header } from "../../components/Header"
import { NavigationModal } from "../../components/NavigationModal"
import { RECRUITERS_DATA, Recruiter } from "../data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  ArrowLeft,
  Star,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Briefcase,
  Users,
  Send,
  MessageSquare,
  Sparkles,
  Award,
  Globe,
  Share2,
  Check,
} from "lucide-react"

export default function RecruiterDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const router = useRouter()
  const { id } = params
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [formSent, setFormSent] = useState(false)
  const [companyName, setCompanyName] = useState("")
  const [contactTelegram, setContactTelegram] = useState("")
  const [roleRequirement, setRoleRequirement] = useState("")

  const recruiter =
    RECRUITERS_DATA.find((r) => r.id === id) || RECRUITERS_DATA[0]

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSent(true)
  }

  return (
    <div className="min-h-screen w-full bg-[#f2f5f4] text-[#163300] relative overflow-x-hidden flex flex-col selection:bg-[#9fe870] selection:text-[#163300]">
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
        {/* Universal Header (Strictly Logo & Menu) */}
        <Header activePage="b2b" onOpenMenu={() => setIsNavOpen(true)} />

        {/* Back Link */}
        <div className="flex items-center justify-between">
          <Link
            href="/recruiters"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#868685] hover:text-[#163300] transition-colors"
          >
            <ArrowLeft className="size-4" />
            <span>Назад к каталогу рекрутеров</span>
          </Link>

          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="gap-1.5 h-8 text-xs font-semibold rounded-xl bg-white"
          >
            {copied ? <Check className="size-3.5 text-emerald-600" /> : <Share2 className="size-3.5" />}
            <span>{copied ? "Ссылка скопирована" : "Поделиться"}</span>
          </Button>
        </div>

        {/* ================= 2-COLUMN PROFILE LAYOUT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {/* LEFT 2 COLS: MAIN INFO & ABOUT */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Top Card: Photo, Name, Badges */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-black/[0.08] shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="relative size-24 sm:size-28 rounded-3xl overflow-hidden bg-[#f2f5f4] border border-black/[0.08] shrink-0">
                <img
                  src={recruiter.avatar}
                  alt={recruiter.name}
                  className="w-full h-full object-cover"
                />
                {recruiter.verified && (
                  <div className="absolute bottom-0 right-0 bg-[#9fe870] text-[#163300] rounded-tl-xl p-1">
                    <ShieldCheck className="size-4" />
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 flex-1 min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-xl sm:text-2xl font-black text-[#163300] tracking-tight">
                    {recruiter.name}
                  </h1>
                  <span className="bg-[#9fe870]/30 text-[#163300] text-xs font-bold px-2.5 py-0.5 rounded-full">
                    Проверенный эксперт
                  </span>
                </div>

                <p className="text-sm sm:text-base font-semibold text-[#163300]/80">
                  {recruiter.role}
                </p>

                <div className="flex items-center gap-3 text-xs text-[#868685] flex-wrap">
                  <span>{recruiter.company}</span>
                  <span>•</span>
                  <span>{recruiter.experienceLabel}</span>
                  <span>•</span>
                  <span>{recruiter.locationLabel}</span>
                </div>

                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1 bg-[#163300]/[0.06] px-2.5 py-1 rounded-xl">
                    <Star className="size-3.5 fill-[#163300] text-[#163300]" />
                    <span className="text-xs font-bold text-[#163300]">
                      {recruiter.rating}
                    </span>
                    <span className="text-xs text-[#868685]">
                      ({recruiter.reviewsCount} отзывов)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white rounded-2xl p-4 border border-black/[0.06] shadow-xs flex flex-col">
                <span className="text-xs text-[#868685]">Закрыто вакансий</span>
                <span className="text-lg sm:text-xl font-black text-[#163300] mt-1">
                  {recruiter.closedVacanciesCount}+
                </span>
                <span className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                  100% гарантия
                </span>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-black/[0.06] shadow-xs flex flex-col">
                <span className="text-xs text-[#868685]">Срок закрытия</span>
                <span className="text-lg sm:text-xl font-black text-[#163300] mt-1">
                  ~{recruiter.avgClosingDays} дней
                </span>
                <span className="text-[11px] text-[#868685] mt-0.5">
                  от брифа до оффера
                </span>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-black/[0.06] shadow-xs flex flex-col">
                <span className="text-xs text-[#868685]">Формат работы</span>
                <span className="text-sm font-bold text-[#163300] mt-1 truncate">
                  {recruiter.formatLabel}
                </span>
                <span className="text-[11px] text-[#868685] mt-0.5">
                  Договор B2B / ИП
                </span>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-black/[0.06] shadow-xs flex flex-col">
                <span className="text-xs text-[#868685]">Гарантийный срок</span>
                <span className="text-lg sm:text-xl font-black text-[#163300] mt-1">
                  90 дней
                </span>
                <span className="text-[11px] text-[#868685] mt-0.5">
                  бесплатная замена
                </span>
              </div>
            </div>

            {/* About & Approach */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-black/[0.08] shadow-xs flex flex-col gap-4">
              <h2 className="text-base sm:text-lg font-bold text-[#163300]">
                О подходе и экспертизе
              </h2>
              <p className="text-sm sm:text-base text-[#163300]/80 leading-relaxed whitespace-pre-line">
                {recruiter.about}
              </p>

              <div className="pt-4 border-t border-black/[0.06] flex flex-col gap-2.5">
                <h3 className="text-xs font-bold text-[#163300]">
                  Ключевые компетенции и стек подбора
                </h3>
                <div className="flex flex-wrap gap-2">
                  {recruiter.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-xl bg-[#f2f5f4] text-[#163300] text-xs font-semibold border border-black/[0.04]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Service Process */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-black/[0.08] shadow-xs flex flex-col gap-5">
              <h2 className="text-base sm:text-lg font-bold text-[#163300]">
                Этапы сотрудничества
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5 p-4 rounded-2xl bg-[#f2f5f4]/80 border border-black/[0.04]">
                  <span className="size-6 rounded-full bg-[#163300] text-white text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  <span className="text-xs font-bold text-[#163300] mt-1">
                    Снятие брифа
                  </span>
                  <span className="text-[11px] text-[#868685]">
                    Формируем точный профиль кандидата и карту поиска за 24 часа.
                  </span>
                </div>

                <div className="flex flex-col gap-1.5 p-4 rounded-2xl bg-[#f2f5f4]/80 border border-black/[0.04]">
                  <span className="size-6 rounded-full bg-[#163300] text-white text-xs font-bold flex items-center justify-center">
                    2
                  </span>
                  <span className="text-xs font-bold text-[#163300] mt-1">
                    Первый шорт-лист
                  </span>
                  <span className="text-[11px] text-[#868685]">
                    Отбор 3–5 проверенных финалистов уже через 3-5 дней.
                  </span>
                </div>

                <div className="flex flex-col gap-1.5 p-4 rounded-2xl bg-[#f2f5f4]/80 border border-black/[0.04]">
                  <span className="size-6 rounded-full bg-[#163300] text-white text-xs font-bold flex items-center justify-center">
                    3
                  </span>
                  <span className="text-xs font-bold text-[#163300] mt-1">
                    Выход и гарантия
                  </span>
                  <span className="text-[11px] text-[#868685]">
                    Подписание оффера, онбординг и 3 месяца гарантийного периода.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 1 COL: CONTACT & INQUIRY FORM */}
          <div className="flex flex-col gap-6 sticky top-6">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-black/[0.08] shadow-sm flex flex-col gap-5">
              <div className="flex flex-col">
                <span className="text-xs text-[#868685]">Стоимость услуг</span>
                <span className="text-xl sm:text-2xl font-black text-[#163300] mt-0.5">
                  {recruiter.priceModel}
                </span>
                <span className="text-[11px] text-[#868685] mt-1">
                  Оплата только по факту выхода кандидата на работу
                </span>
              </div>

              {/* Direct Telegram Action */}
              <a
                href={recruiter.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button className="w-full bg-[#163300] hover:bg-[#163300]/90 text-white font-bold rounded-2xl h-12 gap-2 shadow-xs cursor-pointer">
                  <Send className="size-4" />
                  <span>Написать в Telegram</span>
                </Button>
              </a>

              <div className="relative flex items-center justify-center">
                <div className="w-full border-t border-black/[0.08]" />
                <span className="bg-white px-3 text-[11px] text-[#868685] absolute uppercase tracking-wider font-semibold">
                  или заявка
                </span>
              </div>

              {/* Form */}
              {formSent ? (
                <div className="p-5 rounded-2xl bg-[#9fe870]/20 border border-[#9fe870] flex flex-col items-center text-center gap-2">
                  <CheckCircle2 className="size-8 text-[#163300]" />
                  <span className="text-sm font-bold text-[#163300]">
                    Заявка успешно отправлена!
                  </span>
                  <span className="text-xs text-[#163300]/80">
                    {recruiter.name} свяжется с вами в течение 2 часов.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubmitRequest} className="flex flex-col gap-3">
                  <div>
                    <label className="text-[11px] font-bold text-[#163300] block mb-1">
                      Компания
                    </label>
                    <Input
                      required
                      placeholder="Название вашей компании"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="h-10 text-xs rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-[#163300] block mb-1">
                      Кого ищете?
                    </label>
                    <Input
                      required
                      placeholder="Например: Senior Go Engineer, Team Lead"
                      value={roleRequirement}
                      onChange={(e) => setRoleRequirement(e.target.value)}
                      className="h-10 text-xs rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-[#163300] block mb-1">
                      Ваш контакт в Telegram / телефон
                    </label>
                    <Input
                      required
                      placeholder="@username или +7..."
                      value={contactTelegram}
                      onChange={(e) => setContactTelegram(e.target.value)}
                      className="h-10 text-xs rounded-xl"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="outline"
                    className="w-full h-11 rounded-xl text-xs font-bold border-[#163300] text-[#163300] hover:bg-[#163300] hover:text-white transition-colors cursor-pointer mt-1"
                  >
                    Запросить консультацию
                  </Button>
                </form>
              )}

              <div className="flex items-center gap-2 text-[11px] text-[#868685] pt-2">
                <ShieldCheck className="size-3.5 text-emerald-700 shrink-0" />
                <span>Безопасная сделка и NDA по запросу</span>
              </div>
            </div>
          </div>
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

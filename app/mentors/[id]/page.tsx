"use client"

import React, { use, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "../../components/Header"
import { NavigationModal } from "../../components/NavigationModal"
import { MENTORS_DATA, Mentor } from "../data"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  Star,
  ShieldCheck,
  Calendar,
  Clock,
  Sparkles,
  Award,
  Check,
  CheckCircle2,
  Share2,
  Send,
  MessageSquare,
} from "lucide-react"

export default function MentorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const router = useRouter()
  const { id } = use(params)
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [booked, setBooked] = useState(false)

  const mentor =
    MENTORS_DATA.find((m) => m.id === id) || MENTORS_DATA[0]

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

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
        {/* Universal Header (strictly Logo & Menu) */}
        <Header activePage="mentors" onOpenMenu={() => setIsNavOpen(true)} />

        {/* Back Link & Share */}
        <div className="flex items-center justify-between">
          <Link
            href="/mentors"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#868685] hover:text-[#163300] transition-colors"
          >
            <ArrowLeft className="size-4" />
            <span>Назад к каталогу менторов</span>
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

        {/* ================= MENTOR PROFILE CARD ================= */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-black/[0.08] shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="relative size-24 sm:size-28 rounded-3xl overflow-hidden bg-[#f2f5f4] border border-black/[0.08] shrink-0">
            <img
              src={mentor.avatar}
              alt={mentor.name}
              className="w-full h-full object-cover"
            />
            {mentor.isOnline && (
              <div className="absolute bottom-0 right-0 bg-[#9fe870] text-[#163300] rounded-tl-xl p-1">
                <ShieldCheck className="size-4" />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 flex-1 min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-black text-[#163300] tracking-tight">
                {mentor.name}
              </h1>
              <span className="bg-[#8465de]/15 text-[#8465de] text-xs font-bold px-2.5 py-0.5 rounded-full">
                Топ-ментор
              </span>
            </div>

            <p className="text-sm sm:text-base font-semibold text-[#163300]/80">
              {mentor.role}
            </p>

            <div className="flex items-center gap-3 text-xs text-[#868685] flex-wrap">
              <span>{mentor.company}</span>
              <span>•</span>
              <span>{mentor.experienceYears} лет опыта</span>
              <span>•</span>
              <span>{mentor.menteesCount}+ сессий</span>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1 bg-[#163300]/[0.06] px-2.5 py-1 rounded-xl">
                <Star className="size-3.5 fill-[#163300] text-[#163300]" />
                <span className="text-xs font-bold text-[#163300]">
                  {mentor.rating}
                </span>
                <span className="text-xs text-[#868685]">
                  ({mentor.reviewsCount} отзывов)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= 2-COLUMN DETAILS & BOOKING ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {/* LEFT 2 COLS: MENTOR INFO */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-black/[0.08] shadow-xs flex flex-col gap-5">
              <h2 className="text-base sm:text-lg font-bold text-[#163300]">
                О менторе и темах консультаций
              </h2>
              <p className="text-sm sm:text-base text-[#163300]/80 leading-relaxed whitespace-pre-line">
                {mentor.bio}
              </p>

              <div className="pt-4 border-t border-black/[0.06] flex flex-col gap-2.5">
                <h3 className="text-xs font-bold text-[#163300]">
                  С чем я помогу
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#163300]/90">
                  <div className="p-3 rounded-xl bg-[#f2f5f4] flex items-center gap-2 font-medium">
                    <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
                    <span>Подготовка к собеседованиям в BigTech / FAANG</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#f2f5f4] flex items-center gap-2 font-medium">
                    <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
                    <span>Разбор и аудит архитектуры (System Design)</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#f2f5f4] flex items-center gap-2 font-medium">
                    <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
                    <span>Карьерный трек: переход в Senior / Tech Lead</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#f2f5f4] flex items-center gap-2 font-medium">
                    <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
                    <span>Аудит резюме и портфолио</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.06] flex flex-col gap-2.5">
                <h3 className="text-xs font-bold text-[#163300]">
                  Теги и стек экспертизы
                </h3>
                <div className="flex flex-wrap gap-2">
                  {mentor.tags.map((tag, idx) => (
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
          </div>

          {/* RIGHT 1 COL: BOOKING CARD */}
          <div className="flex flex-col gap-6 sticky top-6">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-black/[0.08] shadow-sm flex flex-col gap-5">
              <div className="flex flex-col">
                <span className="text-xs text-[#868685]">Стоимость консультации:</span>
                <span className="text-2xl font-black text-[#163300] mt-0.5">
                  {mentor.price}
                </span>
                <span className="text-[11px] text-[#868685] mt-1">
                  1 час онлайн (Google Meet / Zoom)
                </span>
              </div>

              {booked ? (
                <div className="p-5 rounded-2xl bg-[#9fe870]/20 border border-[#9fe870] flex flex-col items-center text-center gap-2">
                  <CheckCircle2 className="size-8 text-[#163300]" />
                  <span className="text-sm font-bold text-[#163300]">
                    Заявка на сессию принята!
                  </span>
                  <span className="text-xs text-[#163300]/80">
                    {mentor.name} подтвердит слот и пришлет ссылку на встречу.
                  </span>
                </div>
              ) : (
                <Button
                  onClick={() => setBooked(true)}
                  className="w-full bg-[#163300] hover:bg-[#163300]/90 text-white font-bold rounded-2xl h-12 gap-2 shadow-xs cursor-pointer"
                >
                  <Calendar className="size-4" />
                  <span>Забронировать сессию</span>
                </Button>
              )}

              <div className="flex items-center gap-2 text-[11px] text-[#868685]">
                <ShieldCheck className="size-3.5 text-emerald-700 shrink-0" />
                <span>100% возврат средств при отмене за 24 часа</span>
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

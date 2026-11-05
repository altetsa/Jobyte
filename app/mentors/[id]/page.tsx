"use client"

import React, { use, useState } from "react"
import Link from "next/link"
import { Header } from "../../components/Header"
import { NavigationModal } from "../../components/NavigationModal"
import { MENTORS_DATA, Mentor } from "../data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  Check,
  X,
  Sparkles,
  MapPin,
  HelpCircle,
  FileText,
  Rocket,
  UserPlus,
  MessageSquare,
  Globe,
  Briefcase,
  Share2,
} from "lucide-react"

export default function MentorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  // Modals for FAQ and CTA
  const [activeInfoModal, setActiveInfoModal] = useState<"how-it-works" | "become-mentor" | "contract" | "find-mentor" | null>(null)

  // Booking Form State
  const [bookingForm, setBookingForm] = useState({
    name: "",
    telegram: "",
    phone: "",
    request: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isBooked, setIsBooked] = useState(false)

  const mentor =
    MENTORS_DATA.find((m) => m.id === id) || MENTORS_DATA[0]

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsBooked(true)
    }, 600)
  }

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
        {/* Universal Header */}
        <Header activePage="mentors" onOpenMenu={() => setIsNavOpen(true)} />

        {/* Back Link & Share bar */}
        <div className="flex items-center justify-between">
          <Link
            href="/mentors"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#163300]/70 hover:text-[#163300] transition-colors"
          >
            <ArrowLeft className="size-4" />
            <span>Назад к каталогу менторов</span>
          </Link>

          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="gap-1.5 h-9 text-xs font-semibold rounded-xl bg-white border-black/[0.08] text-[#163300] hover:bg-[#f6f8f6] shadow-2xs"
          >
            {copied ? <Check className="size-3.5 text-emerald-600" /> : <Share2 className="size-3.5" />}
            <span>{copied ? "Ссылка скопирована" : "Поделиться профилем"}</span>
          </Button>
        </div>

        {/* ================= HERO TITLE (Figma Frame 117:4826) ================= */}
        <div className="flex flex-col gap-2 pt-1">
          <h1 className="font-['Inter:Bold'] font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight text-[#163300] flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="bg-[#9fe870] px-3 sm:px-4 py-0.5 sm:py-1 rounded-2xl text-[#163300] inline-block shadow-xs">
              Boost!
            </span>
            <span>My</span>
            <span className="underline decoration-[#9fe870] decoration-4 underline-offset-8">
              Career
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#163300]/70 max-w-2xl leading-relaxed">
            Индивидуальная менторская сессия и карьерный трек с подтвержденным экспертом рынка.
          </p>
        </div>

        {/* ================= 2-COLUMN MAIN CONTENT ================= */}
        <div className="w-full flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          {/* ================= LEFT COLUMN (FAQ & CTA) ================= */}
          <aside className="w-full lg:w-[310px] xl:w-[332px] shrink-0 flex flex-col gap-5">
            {/* FAQ Card */}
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

            {/* CTA Card */}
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

          {/* ================= RIGHT COLUMN (Mentor Details & Booking Form) ================= */}
          <main className="flex-1 w-full flex flex-col gap-6 min-w-0">
            {/* ================= CARD 1: MENTOR PROFILE ================= */}
            <article className="bg-white rounded-3xl border border-black/[0.08] p-6 sm:p-8 shadow-xs flex flex-col gap-6">
              {/* Top: Avatar, Name & Badges */}
              <div className="flex items-start sm:items-center gap-5">
                <div className="size-[88px] sm:size-[100px] rounded-2xl overflow-hidden bg-[#f2f5f4] border border-black/[0.08] shrink-0 relative">
                  <img
                    src={mentor.avatar}
                    alt={mentor.name}
                    className="w-full h-full object-cover block"
                  />
                  {mentor.isOnline && (
                    <div className="absolute bottom-1 right-1 size-3.5 rounded-full bg-[#9fe870] border-2 border-white" title="Онлайн" />
                  )}
                </div>

                <div className="flex flex-col gap-2 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-bold text-2xl sm:text-3xl text-[#163300] tracking-tight">
                      {mentor.name}
                    </h2>
                    <span title="Верифицированный ментор Jobyte" className="inline-flex items-center">
                      <ShieldCheck className="size-6 text-[#163300] shrink-0" />
                    </span>
                  </div>

                  {/* Badges / Tags */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold px-3 py-1 rounded-xl bg-[#f8f7f1] text-[#163300] border border-black/[0.06]">
                      {mentor.role}
                    </span>
                    <span className="text-xs font-medium px-3 py-1 rounded-xl bg-[#f8f7f1] text-[#163300] border border-black/[0.06]">
                      {mentor.specializationLabel}
                    </span>
                    <span className="text-xs font-medium px-3 py-1 rounded-xl bg-[#f8f7f1] text-[#163300] border border-black/[0.06] flex items-center gap-1">
                      <MapPin className="size-3.5 text-[#163300]/60" />
                      <span>{mentor.location}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-black/[0.08]" />

              {/* About / Bio section */}
              <div className="flex flex-col gap-2">
                <h3 className="font-bold text-base text-[#163300]">О себе:</h3>
                <p className="text-sm sm:text-base text-[#0f172a]/90 leading-relaxed">
                  {mentor.bio}
                </p>
              </div>

              {/* Divider */}
              <div className="border-t border-black/[0.08]" />

              {/* С чем могу помочь: */}
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-base text-[#163300]">С чем могу помочь:</h3>
                <ul className="flex flex-col gap-2 text-sm sm:text-base text-[#0f172a]/85">
                  {mentor.helpList && mentor.helpList.length > 0 ? (
                    mentor.helpList.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="size-5 rounded-full bg-[#9fe870]/40 text-[#163300] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="size-3 text-[#163300] stroke-[3]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))
                  ) : (
                    <>
                      <li className="flex items-start gap-2.5">
                        <span className="size-5 rounded-full bg-[#9fe870]/40 text-[#163300] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="size-3 text-[#163300] stroke-[3]" />
                        </span>
                        <span>Подготовка к собеседованиям и разбор сложного технического стека</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="size-5 rounded-full bg-[#9fe870]/40 text-[#163300] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="size-3 text-[#163300] stroke-[3]" />
                        </span>
                        <span>Ревью резюме, портфолио и оптимизация профиля под ATS-фильтры</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="size-5 rounded-full bg-[#9fe870]/40 text-[#163300] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="size-3 text-[#163300] stroke-[3]" />
                        </span>
                        <span>Карьерный трекинг и стратегия перехода на грейды Middle+/Senior</span>
                      </li>
                    </>
                  )}
                </ul>
              </div>

              {/* Divider */}
              <div className="border-t border-black/[0.08]" />

              {/* Кейсы & Опыт */}
              <div className="flex flex-col gap-3">
                <span className="font-bold text-xs uppercase tracking-wider text-[#163300]/60">
                  Кейсы & Опыт
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  {mentor.cases && mentor.cases.length > 0 ? (
                    mentor.cases.map((cs, idx) => (
                      <a
                        key={idx}
                        href={cs.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#f8f7f1] hover:bg-[#eef2ec] text-[#163300] font-semibold text-xs border border-black/[0.06] transition-all cursor-pointer"
                      >
                        <Globe className="size-3.5 text-[#163300]/70" />
                        <span>{cs.label}</span>
                        <ArrowUpRight className="size-3 text-[#163300]/50" />
                      </a>
                    ))
                  ) : (
                    <>
                      <a
                        href="https://jobyte.ru"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#f8f7f1] hover:bg-[#eef2ec] text-[#163300] font-semibold text-xs border border-black/[0.06] transition-all cursor-pointer"
                      >
                        <Globe className="size-3.5 text-[#163300]/70" />
                        <span>Сайт</span>
                        <ArrowUpRight className="size-3 text-[#163300]/50" />
                      </a>
                      <a
                        href="https://jobyte.ru"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#f8f7f1] hover:bg-[#eef2ec] text-[#163300] font-semibold text-xs border border-black/[0.06] transition-all cursor-pointer"
                      >
                        <Briefcase className="size-3.5 text-[#163300]/70" />
                        <span>Портфолио</span>
                        <ArrowUpRight className="size-3 text-[#163300]/50" />
                      </a>
                    </>
                  )}
                </div>
              </div>
            </article>

            {/* ================= CARD 2: BOOKING FORM ================= */}
            <article className="bg-white rounded-3xl border border-black/[0.08] p-6 sm:p-8 shadow-xs flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h3 className="font-bold text-xl sm:text-2xl text-[#163300]">
                  Записаться на консультацию
                </h3>

                <div className="inline-flex items-center gap-2 bg-[#f8f7f1] px-4 py-2 rounded-xl border border-black/[0.06] self-start sm:self-auto">
                  <span className="text-xs font-semibold text-[#163300]/60">Стоимость:</span>
                  <span className="text-sm font-bold text-[#163300]">
                    {mentor.priceZoom || `${mentor.price} / час занятия в Zoom`}
                  </span>
                </div>
              </div>

              {isBooked ? (
                <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl flex flex-col gap-3 text-emerald-900 animate-in fade-in duration-300">
                  <div className="flex items-center gap-2 font-bold text-lg">
                    <Check className="size-5 text-emerald-700 stroke-[3]" />
                    <span>Заявка успешно отправлена!</span>
                  </div>
                  <p className="text-sm leading-relaxed">
                    Спасибо, <strong>{bookingForm.name || "кандидат"}</strong>! Ментор <strong>{mentor.name}</strong> свяжется с вами в Telegram (<strong>{bookingForm.telegram || "указанный контакт"}</strong>) в течение 2 часов для согласования удобного слота в Zoom.
                  </p>
                  <Button
                    onClick={() => {
                      setIsBooked(false)
                      setBookingForm({ name: "", telegram: "", phone: "", request: "" })
                    }}
                    className="self-start mt-2 bg-[#163300] text-white rounded-xl text-xs font-semibold h-9"
                  >
                    Отправить еще одну заявку
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="flex flex-col gap-5">
                  {/* 3 Inputs in row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#163300]">
                        Ваше имя*
                      </label>
                      <Input
                        required
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                        placeholder="Мария"
                        className="rounded-xl h-11 bg-[#f8f7f1] border-black/[0.08] text-[#163300] placeholder:text-[#163300]/40 focus-visible:ring-2 focus-visible:ring-[#163300]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#163300]">
                        Ник в телеграм (через @)*
                      </label>
                      <Input
                        required
                        value={bookingForm.telegram}
                        onChange={(e) => setBookingForm({ ...bookingForm, telegram: e.target.value })}
                        placeholder="@username"
                        className="rounded-xl h-11 bg-[#f8f7f1] border-black/[0.08] text-[#163300] placeholder:text-[#163300]/40 focus-visible:ring-2 focus-visible:ring-[#163300]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#163300]">
                        Номер телефона
                      </label>
                      <Input
                        type="tel"
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                        placeholder="+7 (999) 999-99-99"
                        className="rounded-xl h-11 bg-[#f8f7f1] border-black/[0.08] text-[#163300] placeholder:text-[#163300]/40 focus-visible:ring-2 focus-visible:ring-[#163300]"
                      />
                    </div>
                  </div>

                  {/* Textarea Request */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-[#163300]">
                      Ваш запрос
                    </label>
                    <Textarea
                      rows={4}
                      value={bookingForm.request}
                      onChange={(e) => setBookingForm({ ...bookingForm, request: e.target.value })}
                      placeholder="Хочу подготовиться к поиску работы: исправить резюме, пройти тренировочное интервью и получить рекомендации по улучшению портфолио"
                      className="rounded-xl bg-[#f8f7f1] border-black/[0.08] text-[#163300] placeholder:text-[#163300]/40 focus-visible:ring-2 focus-visible:ring-[#163300] resize-y"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex flex-col gap-2.5 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-13 bg-[#9fe870] hover:bg-[#8bd85c] disabled:opacity-60 text-[#163300] font-bold text-base rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer active:scale-[0.99]"
                    >
                      {isSubmitting ? (
                        <span>Отправляем заявку...</span>
                      ) : (
                        <span>Записаться на консультацию</span>
                      )}
                    </button>

                    <p className="text-xs text-center text-[#163300]/60">
                      Нажимая на кнопку «Записаться на консультацию», вы соглашаетесь с{" "}
                      <button
                        type="button"
                        onClick={() => setActiveInfoModal("contract")}
                        className="underline hover:text-[#163300] cursor-pointer"
                      >
                        Условиями использования
                      </button>{" "}
                      и политикой конфиденциальности
                    </p>
                  </div>
                </form>
              )}
            </article>
          </main>
        </div>
      </div>

      {/* ================= MODAL: Navigation Drawer ================= */}
      <NavigationModal isOpen={isNavOpen} onClose={() => setIsNavOpen(false)} />

      {/* ================= MODAL: FAQ & CTA Details ================= */}
      {activeInfoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-black/[0.08] shadow-2xl p-6 sm:p-8 max-w-lg w-full relative flex flex-col gap-4 text-[#163300]">
            <button
              type="button"
              onClick={() => setActiveInfoModal(null)}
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

                <p className="text-sm text-[#0f172a]/80">
                  Мы приглашаем Senior, Lead инженеров, дизайнеров и CPO с практическим опытом от 4+ лет.
                </p>

                <div className="flex flex-col gap-2.5 pt-2">
                  <a
                    href="https://t.me/jobyte_support"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-11 bg-[#9fe870] hover:bg-[#8bd85c] text-[#163300] font-bold text-sm rounded-xl flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="size-4" />
                    <span>Подать заявку через Telegram (@jobyte_support)</span>
                  </a>

                  <Button
                    variant="outline"
                    onClick={() => setActiveInfoModal(null)}
                    className="w-full h-11 rounded-xl"
                  >
                    Закрыть
                  </Button>
                </div>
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

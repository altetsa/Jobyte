"use client"

import React, { useState } from "react"
import { Mentor } from "./data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  X,
  CheckCircle2,
  Star,
  Award,
  Users,
  Clock,
  Send,
  Calendar,
  Sparkles,
  ShieldCheck,
  Check,
} from "lucide-react"

interface MentorBookingModalProps {
  mentor: Mentor | null
  isOpen: boolean
  onClose: () => void
}

/**
 * Astryx Mentor Booking Modal (Meta Design System - astryx.atmeta.com/components/Dialog)
 * Form-purpose modal with service selection, transparent pricing, and instant booking confirmation.
 */
export const MentorBookingModal: React.FC<MentorBookingModalProps> = ({
  mentor,
  isOpen,
  onClose,
}) => {
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0)
  const [userName, setUserName] = useState("")
  const [userContact, setUserContact] = useState("")
  const [userGoals, setUserGoals] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  if (!isOpen || !mentor) return null

  const selectedService = mentor.services[selectedServiceIndex] || mentor.services[0]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
    }, 600)
  }

  const resetForm = () => {
    setIsSuccess(false)
    setUserName("")
    setUserContact("")
    setUserGoals("")
    setSelectedServiceIndex(0)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      {/* Astryx Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-200 animate-in fade-in cursor-default"
        onClick={resetForm}
        aria-hidden="true"
      />

      {/* Astryx Dialog Surface */}
      <div
        className="relative z-10 w-full max-w-[720px] max-h-[92vh] overflow-y-auto rounded-2xl bg-white p-5 sm:p-7 md:p-8 shadow-2xl border border-black/[0.08] transition-all duration-200 animate-in fade-in zoom-in-95 my-auto select-text"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={resetForm}
          className="absolute right-4 sm:right-6 top-4 sm:top-6 size-9 rounded-full bg-[#f8f7f1] hover:bg-black/10 flex items-center justify-center text-[#163300] active:scale-95 transition-all cursor-pointer z-20 border border-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300]"
          aria-label="Закрыть модальное окно"
        >
          <X className="size-4" />
        </button>

        {isSuccess ? (
          <div className="py-12 sm:py-16 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-200">
            <div className="size-16 rounded-full bg-[#9fe870]/30 border-2 border-[#9fe870] flex items-center justify-center mb-5 text-[#163300] shadow-sm">
              <CheckCircle2 className="size-8 stroke-[2.5]" />
            </div>
            <h3 className="font-semibold text-2xl sm:text-3xl text-[#163300] mb-2 tracking-tight">
              Заявка на менторство принята!
            </h3>
            <p className="text-sm sm:text-base text-[#454745] max-w-[460px] mb-8 leading-relaxed">
              Мы уведомили эксперта <strong className="font-semibold text-[#163300]">{mentor.name}</strong>.
              Куратор свяжется с вами в Telegram в течение 2–3 часов для согласования точного времени созвона в Google Meet.
            </p>
            <Button
              onClick={resetForm}
              variant="default"
              size="lg"
              className="px-8 font-semibold shadow-xs"
            >
              Вернуться в каталог менторов
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {/* Header / Mentor Overview */}
            <div className="flex items-start gap-4 pr-8 border-b border-black/[0.06] pb-5">
              <div className="size-16 sm:size-20 rounded-2xl overflow-hidden shrink-0 border border-black/10 shadow-xs relative bg-[#f8f7f1]">
                <img
                  src={mentor.avatar}
                  alt={mentor.name}
                  className="w-full h-full object-cover block"
                />
              </div>

              <div className="flex flex-col flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-xl sm:text-2xl text-[#163300] tracking-tight truncate">
                    {mentor.name}
                  </h3>
                  {mentor.badge && (
                    <Badge variant={mentor.badge.variant} size="sm">
                      {mentor.badge.text}
                    </Badge>
                  )}
                </div>

                <p className="text-xs sm:text-sm font-medium text-[#454745] mt-0.5">
                  {mentor.role} • <span className="text-[#163300] font-semibold">{mentor.company}</span>
                </p>

                {/* Rating & Stats row */}
                <div className="flex items-center gap-3 text-xs text-[#868685] mt-2 flex-wrap">
                  <div className="flex items-center gap-1 font-semibold text-[#163300] bg-[#f8f7f1] px-2 py-0.5 rounded-md border border-black/5">
                    <Star className="size-3.5 fill-[#e5b800] text-[#e5b800]" />
                    <span>{mentor.rating.toFixed(1)}</span>
                    <span className="text-[#868685] font-normal">({mentor.reviewsCount} отзывов)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="size-3.5 text-[#5faf2d]" />
                    <span>{mentor.menteesCount} подопечных</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#5faf2d] font-semibold">
                    <ShieldCheck className="size-3.5" />
                    <span>Verified Mentor</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio & Key Achievements */}
            <div className="flex flex-col gap-3">
              <p className="text-sm text-[#454745] leading-relaxed">
                {mentor.bio}
              </p>

              {mentor.achievements && mentor.achievements.length > 0 && (
                <div className="p-3.5 bg-[#f8f7f1]/80 rounded-xl border border-black/[0.04]">
                  <h5 className="text-[11px] font-semibold uppercase tracking-wider text-[#163300] mb-1.5 flex items-center gap-1.5">
                    <Award className="size-3.5 text-[#e5b800]" />
                    Ключевые результаты и кейсы:
                  </h5>
                  <ul className="space-y-1 text-xs text-[#454745]">
                    {mentor.achievements.map((ach, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <Check className="size-3.5 text-[#5faf2d] shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Service Selection Cards */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#163300]">
                Выберите формат консультации:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {mentor.services.map((srv, idx) => {
                  const isSelected = selectedServiceIndex === idx
                  return (
                    <div
                      key={idx}
                      onClick={() => setSelectedServiceIndex(idx)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "bg-[#163300]/5 border-[#163300] ring-1 ring-[#163300] shadow-xs"
                          : "bg-white border-black/10 hover:border-black/20 hover:bg-[#f8f7f1]/50"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-semibold text-xs sm:text-sm text-[#163300] leading-snug">
                            {srv.title}
                          </span>
                          <span className="font-bold text-xs sm:text-sm text-[#163300] shrink-0">
                            {srv.price}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#454745] line-clamp-2 leading-relaxed">
                          {srv.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 mt-2.5 text-[11px] text-[#868685]">
                        <Clock className="size-3" />
                        <span>{srv.duration}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Booking Form */}
            <form
              onSubmit={handleSubmit}
              className="pt-4 border-t border-black/[0.06] flex flex-col gap-3 bg-[#f8f7f1]/50 p-4 sm:p-5 rounded-2xl border border-black/[0.04]"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-sm sm:text-base text-[#163300]">
                    Запись на сессию
                  </h4>
                  <p className="text-xs text-[#868685]">
                    Оплата происходит только после подтверждения слота экспертом
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#868685] block">К оплате:</span>
                  <span className="font-bold text-base sm:text-lg text-[#163300]">
                    {selectedService?.price || mentor.price}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                <div>
                  <label className="block text-xs font-medium text-[#163300] mb-1">
                    Ваше имя <span className="text-red-500">*</span>
                  </label>
                  <Input
                    required
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Сергей"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#163300] mb-1">
                    Telegram (@username) или Телефон <span className="text-red-500">*</span>
                  </label>
                  <Input
                    required
                    type="text"
                    value={userContact}
                    onChange={(e) => setUserContact(e.target.value)}
                    placeholder="@username или +7 999 000-00-00"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#163300] mb-1">
                  Какую цель хотите разобрать на созвоне?
                </label>
                <Input
                  type="text"
                  value={userGoals}
                  onChange={(e) => setUserGoals(e.target.value)}
                  placeholder="Например: подготовка к System Design в Авито или разбор резюме"
                />
              </div>

              {/* Guarantee info */}
              <div className="flex items-center gap-2 text-[11px] text-[#454745] bg-white p-2.5 rounded-xl border border-black/[0.04]">
                <ShieldCheck className="size-4 text-[#5faf2d] shrink-0" />
                <span>
                  <strong>Гарантия Jobyte:</strong> 100% возврат средств, если консультация не состоялась или не соответствовала заявленному описанию.
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="default"
                  onClick={resetForm}
                >
                  Отмена
                </Button>
                <Button
                  type="submit"
                  variant="default"
                  size="default"
                  loading={isSubmitting}
                  leadingIcon={<Send className="size-4" />}
                  className="px-6 font-medium shadow-xs"
                >
                  Забронировать сессию
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}

"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { X, CheckCircle2, Send, Sparkles } from "lucide-react"

interface DetailModalProps {
  isOpen: boolean
  onClose: () => void
  category: "vacancy" | "mentor" | "b2b" | "info" | null
  title: string
}

/**
 * Astryx Detail & Contact Modal Component (Meta Design System - astryx.atmeta.com/components/Dialog)
 * Form-purpose modal for mentor booking, B2B inquiries, and system notifications.
 */
export const DetailModal: React.FC<DetailModalProps> = ({
  isOpen,
  onClose,
  category,
  title,
}) => {
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState("")

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      onClose()
    }, 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Astryx Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-200 animate-in fade-in cursor-default"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Astryx Modal Dialog Container */}
      <div
        className="relative z-10 w-full max-w-[520px] bg-white rounded-2xl p-6 sm:p-7 shadow-2xl border border-black/[0.08] animate-in fade-in zoom-in-95 duration-200 select-text my-auto"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-black/[0.06] pr-8">
          <Badge
            variant={
              category === "mentor"
                ? "purple"
                : category === "vacancy"
                ? "accent"
                : "secondary"
            }
            size="sm"
            dot
          >
            {category === "vacancy" && "Закрытая позиция"}
            {category === "mentor" && "Профиль ментора"}
            {category === "b2b" && "Я2B для HR-команд"}
            {category === "info" && "Информация"}
          </Badge>

          {/* Astryx Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 size-8 rounded-full flex items-center justify-center text-[#454745] hover:text-[#163300] hover:bg-black/5 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300]"
            aria-label="Закрыть окно"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="py-4">
          <h3 className="font-semibold text-xl sm:text-2xl text-[#163300] tracking-tight mb-2">
            {title}
          </h3>

          {category === "vacancy" && (
            <div className="flex flex-col gap-3 text-sm text-[#454745] leading-relaxed">
              <p>
                Прямой доступ к вакансиям, которые не публикуются на публичных
                досках объявлений.
              </p>
              <div className="bg-[#f8f7f1] p-4 rounded-xl flex flex-col gap-2 text-xs sm:text-sm border border-black/[0.04]">
                <div className="flex justify-between">
                  <span className="text-[#868685]">Уровень вилки:</span>
                  <span className="text-[#163300] font-semibold">
                    280 000 — 450 000 ₽
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#868685]">Формат:</span>
                  <span className="text-[#163300]">Удаленно / Гибрид</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#868685]">Компании:</span>
                  <span className="text-[#163300] font-medium">
                    VK, Т-Банк, Яндекс, Ozon, Авито
                  </span>
                </div>
              </div>
            </div>
          )}

          {category === "mentor" && (
            <div className="flex flex-col gap-3 text-sm text-[#454745] leading-relaxed">
              <p>
                Индивидуальная менторская сессия: разбор резюме, mock-интервью,
                System Design и карьерный трекинг.
              </p>
              <div className="bg-[#8465de]/5 p-4 rounded-xl flex flex-col gap-2 text-xs sm:text-sm border border-[#8465de]/15">
                <div className="flex justify-between">
                  <span className="text-[#868685]">Длительность:</span>
                  <span className="text-[#163300] font-medium">60–90 минут</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#868685]">Стоимость:</span>
                  <span className="text-[#8465de] font-bold">
                    от 4 500 ₽ / сессия
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#868685]">Экспертиза:</span>
                  <span className="text-[#163300]">Senior, Lead, CTO</span>
                </div>
              </div>
            </div>
          )}

          {category === "b2b" && (
            <div className="flex flex-col gap-3 text-sm text-[#454745] leading-relaxed">
              <p>
                Комплексные решения для IT-найма: пакетное размещение по сетке
                Telegram (100k+ IT), доступ к базе резюме и AI Screening Copilot.
              </p>
              <div className="bg-[#163300]/5 p-4 rounded-xl flex flex-col gap-2 text-xs sm:text-sm border border-[#163300]/10">
                <div className="flex justify-between">
                  <span className="text-[#868685]">Разовое премиум:</span>
                  <span className="text-[#163300] font-semibold">3 900 ₽</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#868685]">Пакет «Старт» (5 поз.):</span>
                  <span className="text-[#163300] font-semibold">14 900 ₽</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#868685]">Bounty Hiring:</span>
                  <span className="text-[#5faf2d] font-bold">Оплата за оффер</span>
                </div>
              </div>
            </div>
          )}

          {category === "info" && (
            <div className="flex flex-col gap-3 text-sm text-[#454745] leading-relaxed">
              <p>
                Раздел «{title}» находится в активной разработке. Оставьте
                контакт, чтобы получить уведомление о запуске первыми.
              </p>
            </div>
          )}
        </div>

        {/* Footer Form with Astryx Elements */}
        {submitted ? (
          <div className="p-4 bg-[#9fe870]/20 rounded-xl text-center text-[#163300] font-medium text-sm border border-[#9fe870]/40 flex items-center justify-center gap-2">
            <CheckCircle2 className="size-4 text-[#5faf2d]" />
            <span>Заявка отправлена! Менеджер свяжется с вами.</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 pt-3 border-t border-black/[0.06]"
          >
            <Input
              type="text"
              required
              placeholder="Ваш Telegram (@username) или Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="flex items-center justify-end gap-2.5 pt-1">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onClose}
              >
                Отмена
              </Button>
              <Button
                type="submit"
                variant="default"
                size="sm"
                leadingIcon={<Send className="size-3.5" />}
              >
                Отправить заявку
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

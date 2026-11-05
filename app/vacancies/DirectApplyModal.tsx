"use client"

import React, { useState } from "react"
import { Vacancy } from "./data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  X,
  Send,
  Mail,
  Phone,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Lock,
  Sparkles,
} from "lucide-react"

interface DirectApplyModalProps {
  isOpen: boolean
  onClose: () => void
  vacancy: Vacancy | null
}

/**
 * Astryx Direct Application Modal (Meta Design System - astryx.atmeta.com/components/Dialog)
 * Corresponds to Figma Frame node-id=132-3910
 * Displays direct HR contact cards (Telegram, email, phone) + direct application form + safety badge.
 */
export const DirectApplyModal: React.FC<DirectApplyModalProps> = ({
  isOpen,
  onClose,
  vacancy,
}) => {
  const [name, setName] = useState("")
  const [telegram, setTelegram] = useState("")
  const [phone, setPhone] = useState("")
  const [portfolio, setPortfolio] = useState("")
  const [coverLetter, setCoverLetter] = useState(
    "Хочу подготовиться к поиску работы: исправить резюме, пройти тренировочное интервью и получить рекомендации по улучшению портфолио"
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  if (!isOpen || !vacancy) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setTimeout(() => {
        setIsSubmitted(false)
        onClose()
      }, 2500)
    }, 600)
  }

  const hr = vacancy.hrContact

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      {/* Astryx Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-200 animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Surface */}
      <div
        className="relative z-10 w-full max-w-[620px] bg-white rounded-2xl shadow-2xl border border-black/[0.08] p-5 sm:p-7 my-auto max-h-[92vh] overflow-y-auto select-text animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="apply-modal-title"
      >
        {/* Astryx Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 size-8 rounded-full flex items-center justify-center text-[#454745] hover:text-[#163300] hover:bg-black/5 active:scale-95 transition-all cursor-pointer focus:outline-none"
          aria-label="Закрыть окно"
        >
          <X className="size-4" />
        </button>

        {isSubmitted ? (
          <div className="py-12 flex flex-col items-center justify-center text-center gap-3 animate-in fade-in">
            <div className="size-16 rounded-full bg-[#163300] text-[#9fe870] flex items-center justify-center shadow-md">
              <CheckCircle2 className="size-8" />
            </div>
            <h3 className="font-['Inter:Bold'] font-bold text-2xl text-[#163300]">
              Отклик успешно отправлен!
            </h3>
            <p className="text-sm text-[#454745] max-w-[420px]">
              Ваше резюме и контакты переданы в команду {vacancy.company}. Рекрутер свяжется с вами в Telegram в течение 24 часов.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Header */}
            <div className="flex flex-col gap-1 pr-8">
              <div className="flex items-center gap-2">
                <Badge variant="accent" size="sm" dot>
                  Прямой отклик
                </Badge>
                <span className="text-xs text-[#868685]">{vacancy.company}</span>
              </div>
              <h2 id="apply-modal-title" className="font-['Inter:Bold'] font-bold text-xl sm:text-2xl text-[#163300] mt-0.5">
                Откликнуться на вакансию
              </h2>
              <p className="text-xs sm:text-sm text-[#454745]">
                {vacancy.title} · <strong className="text-[#163300]">{vacancy.salary}</strong>
              </p>
            </div>

            {/* Direct HR Contacts Card (Figma Node 132-3910) */}
            {hr && hr.hasDirectContacts && (
              <div className="bg-[#f8f7f1] rounded-xl p-4 border border-black/[0.06] flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-[#163300] text-[#9fe870] flex items-center justify-center font-bold text-sm shrink-0">
                      {hr.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-[#163300]">{hr.name}</h4>
                      <p className="text-xs text-[#868685]">{hr.role}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" size="sm" className="bg-white border-black/5">
                    Прямой контакт
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-black/[0.06]">
                  {hr.telegram && (
                    <a
                      href={`https://t.me/${hr.telegram.replace("@", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#229ED9]/10 text-[#229ED9] hover:bg-[#229ED9]/20 transition-colors text-xs font-semibold"
                    >
                      <Send className="size-3.5" />
                      <span>{hr.telegram}</span>
                    </a>
                  )}
                  {hr.email && (
                    <a
                      href={`mailto:${hr.email}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/5 text-[#163300] hover:bg-black/10 transition-colors text-xs font-medium"
                    >
                      <Mail className="size-3.5 text-[#868685]" />
                      <span>{hr.email}</span>
                    </a>
                  )}
                  {hr.phone && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/5 text-[#454745] text-xs font-medium">
                      <Phone className="size-3.5 text-[#868685]" />
                      <span>{hr.phone}</span>
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Safety Warning (from Figma Node 132-3910) */}
            <div className="flex items-start gap-2.5 bg-amber-50/90 border border-amber-200/60 rounded-xl p-3 text-xs text-amber-900">
              <ShieldCheck className="size-4 shrink-0 text-amber-600 mt-0.5" />
              <span>
                <strong>Безопасность:</strong> Мы заботимся о вашей безопасности, поэтому напоминаем: не переводите деньги работодателям за работу или тестовые задания.
              </span>
            </div>

            {/* Form Fields */}
            <div className="flex flex-col gap-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-[#163300]">
                    Ваше имя <span className="text-red-500">*</span>
                  </label>
                  <Input
                    required
                    placeholder="Александр Иванов"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-[#163300]">
                    Ник в Telegram (через @) <span className="text-red-500">*</span>
                  </label>
                  <Input
                    required
                    placeholder="@alex_dev"
                    value={telegram}
                    onChange={(e) => setTelegram(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-[#163300]">
                    Номер телефона <span className="text-red-500">*</span>
                  </label>
                  <Input
                    required
                    type="tel"
                    placeholder="+7 (999) 000-00-00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-[#163300]">
                    Ссылка на резюме / портфолио
                  </label>
                  <Input
                    placeholder="hh.ru/resume/... или figma.com/..."
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#163300]">
                  Ваш запрос / Сопроводительное письмо <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-white p-3 text-xs sm:text-sm text-[#163300] placeholder:text-[#868685] shadow-xs outline-none transition-all focus:border-[#163300] focus:ring-2 focus:ring-[#163300]/10 resize-none font-sans"
                />
              </div>
            </div>

            {/* Actions & Legal Notice */}
            <div className="flex flex-col gap-2.5 pt-2">
              <Button
                type="submit"
                variant="accent"
                size="lg"
                disabled={isSubmitting}
                className="w-full gap-2 shadow-md cursor-pointer font-bold bg-[#9FE870] hover:bg-[#8ee05d] text-[#163300]"
              >
                {isSubmitting ? (
                  <span>Отправка отклика...</span>
                ) : (
                  <>
                    <Send className="size-4" />
                    <span>Откликнуться прямо сейчас</span>
                  </>
                )}
              </Button>

              <p className="text-[11px] text-center text-[#868685] leading-relaxed">
                Нажимая на кнопку «Откликнуться прямо сейчас», вы соглашаетесь с{" "}
                <span className="underline cursor-pointer">Условиями использования</span> и{" "}
                <span className="underline cursor-pointer">Политикой конфиденциальности</span>.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

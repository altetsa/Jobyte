"use client"

import React, { useState } from "react"

interface DetailModalProps {
  isOpen: boolean
  onClose: () => void
  category: "vacancy" | "mentor" | "b2b" | "info" | null
  title: string
}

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-[500px] bg-white rounded-[24px] p-6 sm:p-8 shadow-2xl border border-black/5 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-4 border-b border-black/5">
          <span className="text-[12px] font-['Inter:Semi_Bold'] font-semibold tracking-wider uppercase text-[#8465de] bg-[#8465de]/10 px-3 py-1 rounded-full">
            {category === "vacancy" && "Закрытая вакансия"}
            {category === "mentor" && "Профиль ментора"}
            {category === "b2b" && "Я2B Сервис"}
            {category === "info" && "Информация"}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="size-8 rounded-full bg-[#f2f5f4] hover:bg-black/10 flex items-center justify-center text-[#163300] transition-colors cursor-pointer"
          >
            <svg
              className="size-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="py-5">
          <h3 className="font-['Inter:Bold'] font-bold text-[24px] leading-[30px] text-[#163300] mb-2">
            {title}
          </h3>

          {category === "vacancy" && (
            <div className="flex flex-col gap-3 text-[14px] text-[#454745]">
              <p>
                Прямой доступ к вакансиям, которые не публикуются на публичных
                досках объявлений.
              </p>
              <div className="bg-[#f8f7f1] p-3.5 rounded-xl flex flex-col gap-1.5 font-['Inter:Medium'] text-[13px]">
                <div className="flex justify-between">
                  <span className="text-[#868685]">Уровень вилки:</span>
                  <span className="text-[#163300] font-semibold">
                    280 000 — 450 000 ₽
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#868685]">Формат:</span>
                  <span className="text-[#163300]">
                    Удаленно / Гибрид (Москва, СПБ)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#868685]">Компании:</span>
                  <span className="text-[#163300]">
                    VK, Т-Банк, X5, Яндекс
                  </span>
                </div>
              </div>
            </div>
          )}

          {category === "mentor" && (
            <div className="flex flex-col gap-3 text-[14px] text-[#454745]">
              <p>
                Индивидуальная менторская сессия: аудит резюме, mock-interview,
                стратегия переговоров по офферу.
              </p>
              <div className="bg-[#f8f7f1] p-3.5 rounded-xl flex items-center justify-between text-[13px]">
                <span className="text-[#868685]">Длительность:</span>
                <span className="text-[#163300] font-semibold">
                  60 минут (онлайн)
                </span>
              </div>
            </div>
          )}

          {category === "b2b" && (
            <div className="flex flex-col gap-3 text-[14px] text-[#454745]">
              <p>
                Подбор проверенных кандидатов уровня Middle+ и Senior без
                переплат кадровым агентствам.
              </p>
              <div className="bg-[#f8f7f1] p-3.5 rounded-xl text-[13px] text-[#163300]">
                ✓ Доступ к закрытой базе кандидатов с подтвержденными грейдами
                <br />✓ Оплата только за успешный выход сотрудника
              </div>
            </div>
          )}

          {submitted ? (
            <div className="mt-5 p-4 rounded-xl bg-[#5faf2d]/15 border border-[#5faf2d]/30 text-[#163300] text-center font-['Inter:Medium'] text-[14px]">
              Заявка успешно отправлена! Скоро свяжемся с вами.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
              <label className="text-[12px] font-['Inter:Medium'] text-[#868685]">
                Введите ваш email или Telegram:
              </label>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com или @username"
                className="w-full px-4 py-2.5 rounded-xl border border-black/15 focus:outline-none focus:border-[#163300] text-[14px]"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#163300] text-white font-['Inter:Semi_Bold'] font-semibold text-[14px] hover:bg-black active:scale-98 transition-all cursor-pointer mt-1"
              >
                {category === "vacancy" && "Получить офферы"}
                {category === "mentor" && "Записаться на сессию"}
                {category === "b2b" && "Запросить демо для HR"}
                {category === "info" && "Отправить"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

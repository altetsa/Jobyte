"use client"

import React from "react"
import { X, Crown, Sparkles, Check, ArrowRight } from "lucide-react"

interface ProModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ProModal({ isOpen, onClose }: ProModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md bg-white rounded-3xl border border-black/[0.08] shadow-2xl p-6 sm:p-7 overflow-hidden flex flex-col gap-5 z-10 animate-in fade-in-0 zoom-in-95">
        <div className="flex items-center justify-between">
          <div className="size-12 rounded-2xl bg-[#163300] flex items-center justify-center text-[#9fe870] shadow-xs">
            <Crown className="size-6" />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="size-8 rounded-full flex items-center justify-center text-[#868685] hover:bg-black/5 hover:text-[#163300] transition-colors"
            aria-label="Закрыть"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9fe870]/30 text-[#163300] text-xs font-bold w-fit">
            <Sparkles className="size-3.5 text-[#163300]" />
            <span>Jobyte Pro</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#163300] tracking-tight">
            Сортировка «Под моё резюме»
          </h3>
          <p className="text-xs sm:text-sm text-[#868685] leading-relaxed">
            Умный матчинг анализирует ваш опыт, стек технологий и зарплатные ожидания, выводя на первое место вакансии с наибольшей вероятностью оффера.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 bg-[#f8f7f1] rounded-2xl p-4 border border-black/[0.04]">
          <div className="flex items-center gap-2 text-xs font-medium text-[#163300]">
            <Check className="size-4 text-[#163300] stroke-[2.5]" />
            <span>AI-ранжирование совпадения скиллов до 98%</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#163300]">
            <Check className="size-4 text-[#163300] stroke-[2.5]" />
            <span>Приоритетный отклик напрямую фаундерам и Lead HR</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#163300]">
            <Check className="size-4 text-[#163300] stroke-[2.5]" />
            <span>Доступ к закрытому каталогу вакансий</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <button
            type="button"
            onClick={() => {
              alert("Переход к оформлению Jobyte Pro...")
              onClose()
            }}
            className="w-full h-12 rounded-2xl bg-[#163300] text-white font-semibold text-sm hover:bg-[#1f4500] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <span>Попробовать Jobyte Pro</span>
            <ArrowRight className="size-4 text-[#9fe870]" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2 text-xs font-medium text-[#868685] hover:text-[#163300] transition-colors"
          >
            Может быть позже
          </button>
        </div>
      </div>
    </div>
  )
}

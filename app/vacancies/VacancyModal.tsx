"use client"

import React, { useState } from "react"
import { Vacancy } from "./data"
import { CompanyLogo } from "../components/CompanyLogo"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  X,
  Building2,
  MapPin,
  Clock,
  Briefcase,
  ExternalLink,
  Share2,
  CheckCircle2,
  Send,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Heart,
  ChevronRight,
} from "lucide-react"

interface VacancyModalProps {
  vacancy: Vacancy | null
  isOpen: boolean
  onClose: () => void
  onApplyClick?: (vacancy: Vacancy) => void
}

/**
 * Astryx Vacancy Detail Modal (Meta Design System - astryx.atmeta.com)
 * Corresponds to Figma Frame node-id=117-4108
 * Displays complete structured vacancy details: tasks, requirements, benefits, and direct triggers.
 */
export const VacancyModal: React.FC<VacancyModalProps> = ({
  vacancy,
  isOpen,
  onClose,
  onApplyClick,
}) => {
  const [copied, setCopied] = useState(false)

  if (!isOpen || !vacancy) return null

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      {/* Astryx Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-200 animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Detail Dialog Container */}
      <div
        className="relative z-10 w-full max-w-[880px] bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-black/[0.08] overflow-hidden my-auto max-h-[94vh] flex flex-col select-text animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Sticky Top Header with Astryx Close Button */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-black/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Badge variant="accent" size="sm" dot>
              {vacancy.badge?.text || "Закрытая вакансия"}
            </Badge>
            <span className="text-xs text-[#868685] font-medium hidden sm:inline">
              {vacancy.publishedAt}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShare}
              className="gap-1.5 text-xs text-[#454745] hover:text-[#163300]"
            >
              <Share2 className="size-3.5" />
              <span className="hidden sm:inline">{copied ? "Скопировано!" : "Поделиться"}</span>
            </Button>

            <button
              type="button"
              onClick={onClose}
              className="size-8 rounded-full flex items-center justify-center text-[#454745] hover:text-[#163300] hover:bg-black/5 active:scale-95 transition-all cursor-pointer focus:outline-none"
              aria-label="Закрыть"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 flex flex-col gap-8">
          {/* Vacancy Hero Info */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="size-14 sm:size-16 rounded-2xl overflow-hidden shrink-0 shadow-xs">
                  <CompanyLogo
                    company={vacancy.company}
                    logoUrl={vacancy.companyLogo}
                  />
                </div>
                <div>
                  <h1 className="font-['Inter:Bold'] font-bold text-2xl sm:text-3xl text-[#163300] tracking-tight">
                    {vacancy.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-2 mt-1.5">
                    <span className="font-semibold text-sm text-[#163300]">{vacancy.company}</span>
                    <span className="text-[#868685] text-xs">•</span>
                    <span className="text-xs text-[#454745] flex items-center gap-1">
                      <MapPin className="size-3 text-[#868685]" />
                      {vacancy.location}
                    </span>
                    <span className="text-[#868685] text-xs">•</span>
                    <span className="text-xs text-[#454745]">{vacancy.workType}</span>
                  </div>
                </div>
              </div>

              {/* Salary Tag */}
              <div className="flex flex-col sm:items-end">
                <span className="text-xs text-[#868685] uppercase tracking-wider font-semibold">Зарплатная вилка</span>
                <span className="font-['Inter:Bold'] font-bold text-2xl text-[#163300] whitespace-nowrap">
                  {vacancy.salary}
                </span>
              </div>
            </div>

            {/* Quick Skill Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {vacancy.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-[#f8f7f1] border border-black/[0.06] text-xs font-semibold text-[#163300]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Company About (from Figma 117-4108) */}
          {vacancy.companyAbout && (
            <div className="bg-[#f8f7f1] rounded-2xl p-5 sm:p-6 border border-black/[0.06] flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#163300]/70">
                О компании {vacancy.company}
              </span>
              <p className="text-sm text-[#454745] leading-relaxed font-normal">
                {vacancy.companyAbout}
              </p>
            </div>
          )}

          {/* Description */}
          <div className="flex flex-col gap-3">
            <h3 className="font-['Inter:Bold'] font-bold text-lg text-[#163300]">
              Описание позиции
            </h3>
            <p className="text-sm text-[#454745] leading-relaxed">
              {vacancy.description}
            </p>
          </div>

          {/* Tasks & Responsibilities (Задачи) */}
          {vacancy.responsibilities && vacancy.responsibilities.length > 0 && (
            <div className="flex flex-col gap-3.5">
              <h3 className="font-['Inter:Bold'] font-bold text-lg text-[#163300] flex items-center gap-2">
                <span>Задачи</span>
                <Badge variant="secondary" size="sm">{vacancy.responsibilities.length}</Badge>
              </h3>
              <ul className="space-y-2.5">
                {vacancy.responsibilities.map((task, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#454745] leading-relaxed">
                    <span className="size-1.5 rounded-full bg-[#163300] mt-2 shrink-0" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Requirements (Требования) */}
          {vacancy.requirements && vacancy.requirements.length > 0 && (
            <div className="flex flex-col gap-3.5">
              <h3 className="font-['Inter:Bold'] font-bold text-lg text-[#163300] flex items-center gap-2">
                <span>Требования к кандидату</span>
              </h3>
              <ul className="space-y-2.5">
                {vacancy.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#454745] leading-relaxed">
                    <span className="size-1.5 rounded-full bg-[#163300] mt-2 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Benefits & Medical Coverage (Условия & ДМС) */}
          {vacancy.benefits && vacancy.benefits.length > 0 && (
            <div className="bg-[#163300]/[0.03] rounded-2xl p-5 sm:p-6 border border-[#163300]/10 flex flex-col gap-3.5">
              <h3 className="font-['Inter:Bold'] font-bold text-lg text-[#163300]">
                Условия и социальный пакет
              </h3>
              <ul className="space-y-2.5">
                {vacancy.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#163300] leading-relaxed">
                    <Sparkles className="size-4 text-emerald-700 mt-0.5 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sticky Action Footer */}
        <div className="sticky bottom-0 z-20 bg-white/95 backdrop-blur-md px-6 py-4 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button
              variant="accent"
              size="lg"
              onClick={() => {
                onClose()
                onApplyClick?.(vacancy)
              }}
              className="w-full sm:w-auto gap-2 shadow-md font-bold bg-[#9FE870] hover:bg-[#8ee05d] text-[#163300] cursor-pointer"
            >
              <Send className="size-4" />
              <span>Откликнуться прямо сейчас</span>
            </Button>

            {vacancy.hrContact?.hasDirectContacts && (
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  onClose()
                  onApplyClick?.(vacancy)
                }}
                className="gap-2 font-medium cursor-pointer"
              >
                <span>Контакты работодателя</span>
              </Button>
            )}
          </div>

          {vacancy.websiteUrl && (
            <a
              href={vacancy.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#868685] hover:text-[#163300] transition-colors py-1 px-2"
            >
              <span>Сайт компании</span>
              <ExternalLink className="size-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

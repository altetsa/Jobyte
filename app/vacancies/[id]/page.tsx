"use client"

import React, { use, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "../../components/Header"
import { NavigationModal } from "../../components/NavigationModal"
import { DirectApplyModal } from "../DirectApplyModal"
import { CompanyLogo } from "../../components/CompanyLogo"
import { VACANCIES_DATA, Vacancy } from "../data"
import { COMPANIES_DATA } from "../../companies/data"
import { Button } from "@/components/ui/button"
import {
  MapPin,
  Briefcase,
  Code2,
  Clock,
  Eye,
  Send,
  MessageCircle,
} from "lucide-react"

function formatCardSalary(raw?: string): string {
  if (!raw) return "от 90 тыс. ₽"
  let s = raw.split("+")[0].trim()

  if (s.includes("₽")) {
    s = s.replace(/(\d+)\s*000\s*[—–-]\s*(\d+)\s*000\s*₽/, "$1–$2 тыс. ₽")
    s = s.replace(/от\s*(\d+)\s*000\s*₽/, "от $1 тыс. ₽")
    s = s.replace(/до\s*(\d+)\s*000\s*₽/, "до $1 тыс. ₽")
    s = s.replace(/(\d+)\s*000\s*₽/, "$1 тыс. ₽")
  } else if (s.includes("$")) {
    s = s.replace(/(\d+)\s*(\d{3})\s*[—–-]\s*(\d+)\s*(\d{3})\s*\$/, (m, a1, a2, b1, b2) => {
      const v1 = a2 === "000" ? a1 : (parseInt(a1 + a2) / 1000).toFixed(1).replace(".0", "")
      const v2 = b2 === "000" ? b1 : (parseInt(b1 + b2) / 1000).toFixed(1).replace(".0", "")
      return `${v1}k–${v2}k $`
    })
    s = s.replace(/от\s*(\d+)\s*(\d{3})\s*\$/, (m, a1, a2) => {
      const v1 = a2 === "000" ? a1 : (parseInt(a1 + a2) / 1000).toFixed(1).replace(".0", "")
      return `от ${v1}k $`
    })
  } else if (s.includes("€")) {
    s = s.replace(/(\d+)\s*(\d{3})\s*[—–-]\s*(\d+)\s*(\d{3})\s*€/, (m, a1, a2, b1, b2) => {
      const v1 = a2 === "000" ? a1 : (parseInt(a1 + a2) / 1000).toFixed(1).replace(".0", "")
      const v2 = b2 === "000" ? b1 : (parseInt(b1 + b2) / 1000).toFixed(1).replace(".0", "")
      return `${v1}k–${v2}k €`
    })
  } else if (s.includes("USDT")) {
    s = s.replace(/(\d+)\s*(\d{3})\s*[—–-]\s*(\d+)\s*(\d{3})\s*USDT/, (m, a1, a2, b1, b2) => {
      const v1 = a2 === "000" ? a1 : (parseInt(a1 + a2) / 1000).toFixed(1).replace(".0", "")
      const v2 = b2 === "000" ? b1 : (parseInt(b1 + b2) / 1000).toFixed(1).replace(".0", "")
      return `${v1}k–${v2}k USDT`
    })
  }
  return s
}

function cleanPublishedAt(dateStr?: string): string {
  if (!dateStr) return "Вчера"
  return dateStr.replace(/^опубликовано:?\s*/i, "").trim() || "Вчера"
}

export default function VacancyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const router = useRouter()
  const { id } = use(params)
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [isApplyOpen, setIsApplyOpen] = useState(false)
  const [viewedVacancies, setViewedVacancies] = useState<string[]>([])

  const vacancy =
    VACANCIES_DATA.find((v) => v.id === id) || VACANCIES_DATA[0]

  useEffect(() => {
    try {
      const raw = localStorage.getItem("jobyte_viewed_vacancies")
      const list: string[] = raw ? JSON.parse(raw) : []
      if (!list.includes(vacancy.id)) {
        const updated = [...list, vacancy.id]
        localStorage.setItem("jobyte_viewed_vacancies", JSON.stringify(updated))
        setViewedVacancies(updated)
      } else {
        setViewedVacancies(list)
      }
    } catch (e) {}
  }, [vacancy.id])

  // Link to company if exists
  const matchedCompany = COMPANIES_DATA.find((c) =>
    c.name.toLowerCase().includes(vacancy.company.toLowerCase()) ||
    vacancy.company.toLowerCase().includes(c.name.toLowerCase())
  )

  const compSlug = vacancy.company.toLowerCase().includes("яндекс")
    ? "yandex"
    : vacancy.company.toLowerCase().includes("ozon")
    ? "ozon"
    : vacancy.company.toLowerCase().includes("банк")
    ? "tbank"
    : vacancy.company.toLowerCase().includes("авито")
    ? "avito"
    : "yandex"

  // 6 Related vacancies (2 rows of 3 matching Figma 132:3218)
  const relatedVacancies = VACANCIES_DATA.filter((v) => v.id !== vacancy.id).slice(0, 6)

  // Combine skill tags
  const skillTags = Array.from(
    new Set([
      ...(vacancy.stack || []),
      ...(vacancy.tags || []),
      "Разработка",
      "Архитектура",
      "Code Review",
    ])
  ).slice(0, 7)

  const tasks =
    vacancy.responsibilities && vacancy.responsibilities.length > 0
      ? vacancy.responsibilities
      : [
          "Искать проблемы в текущей системе ранжирования и находить точки роста;",
          "Реализовывать улучшения качества ранжирования от гипотезы до внедрения в продакшен;",
          "Работать с NLP-факторами, эмбеддингами и моделями ранжирования;",
          "Переводить бизнес-запросы в конкретные ML-задачи;",
          "Формализовать требования совместно с продуктом;",
          "Взаимодействовать с командой аналитики по контролю качества данных и разметки;",
          "Разрабатывать и внедрять решения для работы с петабайтами данных в реальном времени;",
          "Обеспечивать качество решений в условиях высокой нагрузки.",
        ]

  const requirements =
    vacancy.requirements && vacancy.requirements.length > 0
      ? vacancy.requirements
      : [
          "Расширенная медицинская страховка с первого месяца работы;",
          "Оплачиваемый больничный — 30 дней в году с сохранением полной зарплаты;",
          "ДМС покрывает плановую и неотложную помощь за рубежом, лечение критических заболеваний, стоматологию, чекапы и вакцинацию;",
          "ДМС включает онлайн-консультации с психологами и психотерапию в офисах, где есть соответствующий кабинет;",
          "После года работы ДМС покрывает коррекцию зрения и хирургическое лечение косоглазия;",
          "Оплачиваются ведение беременности и роды для сотрудниц и жён сотрудников со стажем более двух лет;",
          "ДМС для детей и супругов по системе 80/20: компания оплачивает 80% стоимости.",
        ]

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
      <div className="relative z-10 w-full max-w-[1720px] 2xl:max-w-[1840px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 pt-3 sm:pt-4 pb-24 flex flex-col gap-6 sm:gap-8">
        {/* Universal Header (strictly Logo & Menu) */}
        <Header onOpenMenu={() => setIsNavOpen(true)} />

        {/* ================= HERO H1 (Figma 117:4120) ================= */}
        <section className="w-full flex flex-col items-center justify-center text-center pt-2 sm:pt-4 pb-2 gap-2.5 sm:gap-3.5 select-none">
          <h1 className="font-['Inter:Semi_Bold'] font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-[48px] leading-[1.1] sm:leading-[1.15] text-[#163300] tracking-[-0.5px] flex items-center justify-center flex-wrap gap-2.5 sm:gap-3">
            {/* 60x60 White Circle Badge with Bullseye/Target (Figma 117:4122) */}
            <span className="size-11 sm:size-13 md:size-[54px] lg:size-[60px] rounded-full shrink-0 align-middle">
              <img
                src="/assets/vacancy-target-badge.svg"
                alt=""
                className="size-full object-contain block drop-shadow-xs"
              />
            </span>

            <span>{vacancy.title}.</span>

            {/* Grade with Lime Vector Underline (Figma 132:3093 & 132:3094) */}
            <span className="relative inline-block font-normal text-[#454745] px-1">
              <span>{vacancy.grade || "Middle"}.</span>
              <img
                src="/assets/vacancy-underline.svg"
                alt=""
                className="absolute left-0 -bottom-2 sm:-bottom-2.5 w-full h-[12px] sm:h-[15px] pointer-events-none"
              />
            </span>
          </h1>
        </section>

        {/* ================= 2-COLUMN CATALOG LAYOUT (Figma 117:4130 - 1376px) ================= */}
        <div className="w-full max-w-[1376px] 2xl:max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-5 items-start">
          {/* ================= LEFT COLUMN: MAIN CARD (1024px) + RELATED VACANCIES ================= */}
          <div className="flex-1 w-full lg:max-w-[1024px] flex flex-col gap-10">
            {/* Main Vacancy Card (Figma 117:4133) */}
            <div className="w-full bg-white rounded-[16px] p-5 sm:p-6 lg:p-7 border border-[#F2F5F4] shadow-xs flex flex-col justify-between">
              {/* Frame 16: Header info */}
              <div className="flex flex-col gap-4 sm:gap-6 pb-2">
                {/* Frame 19: Date & Clock */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1.5 text-[#737373] font-medium">
                    <span>{cleanPublishedAt(vacancy.publishedAt)}</span>
                    <Clock className="size-4 text-[#737373] stroke-[1.8]" />
                  </div>
                </div>

                {/* Frame 18: Title & Badges */}
                <div className="flex flex-col gap-4">
                  <h2 className="font-['Inter'] font-medium text-2xl sm:text-[28px] lg:text-[30px] leading-[36px] text-[#0A0A0A] tracking-[-0.01em]">
                    {vacancy.title}
                  </h2>

                  {/* Frame 8: Badges row */}
                  <div className="flex flex-wrap gap-2">
                    {/* Badge 1: Salary as badge (matching Figma 117:4142) */}
                    <span className="inline-flex items-center gap-1.5 h-7 px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-semibold text-[#0A0A0A]">
                      <span>{vacancy.salary || "от 90 000 ₽"}</span>
                    </span>

                    {/* Badge 2: Grade */}
                    <span className="inline-flex items-center gap-1.5 h-7 px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                      <Briefcase className="size-3.5 text-[#0A0A0A]" />
                      <span>{vacancy.grade === "Senior" ? "Senior Lead" : vacancy.grade || "Middle"}</span>
                    </span>

                    {/* Badge 3: Stack */}
                    <span className="inline-flex items-center gap-1.5 h-7 px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                      <Code2 className="size-3.5 text-[#0A0A0A]" />
                      <span>{vacancy.stack?.[0] || vacancy.tags?.[0] || "Frontend"}</span>
                      <span className="font-mono text-[#737373] text-[11px] font-normal">
                        {vacancy.stack && vacancy.stack.length > 1 ? `+${vacancy.stack.length - 1}` : "20+"}
                      </span>
                    </span>

                    {/* Badge 4: City */}
                    <span className="inline-flex items-center gap-1.5 h-7 px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                      <MapPin className="size-3.5 text-[#0A0A0A]" />
                      <span>{vacancy.location || "Москва"}</span>
                    </span>

                    {/* Badge 5: Format */}
                    <span className="inline-flex items-center gap-1.5 h-7 px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                      <span>{vacancy.workType || "Гибрид"}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Divider 117:4147 */}
              <div className="w-full my-4 border-t border-[#F2F5F4]" />

              {/* Frame 17: Section "Описание" (117:4149) */}
              <div className="flex flex-col gap-3 py-2">
                <span className="font-['Inter'] text-sm text-[#737373] font-normal">
                  Описание
                </span>
                <p className="font-['Inter'] font-medium text-sm leading-[20px] text-[#0A0A0A] whitespace-pre-line">
                  {vacancy.description ||
                    "Команда качества Видеопоиска помогает находить среди множества видео нужный пользователю контент — сериалы, лекции и развлекательные материалы. Система работает в реальном времени при десятках тысяч RPS, использует петабайты данных, логи, поведение пользователей и мультимодальные сигналы."}
                </p>
              </div>

              {/* Divider */}
              <div className="w-full my-4 border-t border-[#F2F5F4]" />

              {/* Frame 18: Section "Задачи" (117:4152) */}
              <div className="flex flex-col gap-3 py-2">
                <span className="font-['Inter'] text-sm text-[#737373] font-normal">
                  Задачи
                </span>
                <ul className="font-['Inter'] font-medium text-sm leading-[20px] text-[#0A0A0A] flex flex-col gap-2 list-none p-0 m-0">
                  {tasks.map((task, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="size-[5px] rounded-full bg-[#0A0A0A] shrink-0 mt-[7.5px]" />
                      <span className="flex-1">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Divider */}
              <div className="w-full my-4 border-t border-[#F2F5F4]" />

              {/* Frame 19: Section "Требования" (117:4155) */}
              <div className="flex flex-col gap-3 py-2">
                <span className="font-['Inter'] text-sm text-[#737373] font-normal">
                  Требования
                </span>
                <ul className="font-['Inter'] font-medium text-sm leading-[20px] text-[#0A0A0A] flex flex-col gap-2 list-none p-0 m-0">
                  {requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="size-[5px] rounded-full bg-[#0A0A0A] shrink-0 mt-[7.5px]" />
                      <span className="flex-1">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ================= RELATED VACANCIES (Figma 132:3218) ================= */}
            <div className="w-full flex flex-col gap-5 pt-2">
              <h3 className="font-['Inter'] font-medium text-[30px] leading-[36px] text-[#0A0A0A]">
                Вам подойдут эти вакансии
              </h3>

              {/* 2 rows of 3 cards each (each card 328px wide matching Figma 117:3354) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {relatedVacancies.map((rel) => (
                  <a
                    key={rel.id}
                    href={`/vacancies/${rel.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white rounded-[16px] p-5 border border-black/[0.06] shadow-xs hover:shadow-md hover:border-black/15 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[380px] sm:min-h-[399px] h-full group select-none no-underline text-inherit"
                  >
                    {/* Top content */}
                    <div className="flex flex-col gap-5">
                      {/* Header: Salary & Date */}
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-['Inter'] font-semibold text-sm text-[#0A0A0A] leading-5 truncate">
                          {formatCardSalary(rel.salary)}
                        </span>
                        <div className="flex items-center gap-1.5 text-[#737373] text-sm font-medium shrink-0">
                          <span>{cleanPublishedAt(rel.publishedAt)}</span>
                          <Clock className="size-4 text-[#737373] stroke-[1.8]" />
                        </div>
                      </div>

                      {/* Title & Badges */}
                      <div className="flex flex-col gap-4">
                        <h4 className="font-['Inter'] font-normal text-2xl leading-[30px] text-[#0A0A0A] tracking-[-0.01em] group-hover:text-black transition-colors break-words">
                          {rel.title}
                        </h4>

                        <div className="flex flex-wrap gap-2">
                          <span className="inline-flex items-center gap-1.5 h-7 px-2.5 sm:px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                            <Briefcase className="size-3.5 text-[#0A0A0A]" />
                            <span>{rel.grade === "Senior" ? "Senior Lead" : rel.grade || "Middle"}</span>
                          </span>

                          <span className="inline-flex items-center gap-1.5 h-7 px-2.5 sm:px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                            <Code2 className="size-3.5 text-[#0A0A0A]" />
                            <span>{rel.stack?.[0] || rel.tags?.[0] || "Frontend"}</span>
                            <span className="font-mono text-[#737373] text-[11px] font-normal">
                              {rel.stack && rel.stack.length > 1 ? `+${rel.stack.length - 1}` : "20+"}
                            </span>
                          </span>

                          <span className="inline-flex items-center gap-1.5 h-7 px-2.5 sm:px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                            <MapPin className="size-3.5 text-[#0A0A0A]" />
                            <span>{rel.location || "Москва"}</span>
                          </span>

                          <span className="inline-flex items-center gap-1.5 h-7 px-2.5 sm:px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]">
                            <span>{rel.workType || "Гибрид"}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="w-full my-4 border-t border-[#F0F0F0]" />

                    {/* Footer: Company Logo + Name & Profession + Views Counter */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="size-10 rounded-[8px] overflow-hidden shrink-0 shadow-2xs">
                          <CompanyLogo company={rel.company} logoUrl={rel.companyLogo} />
                        </div>

                        <div className="flex flex-col min-w-0">
                          <span
                            onClick={(e) => {
                              e.preventDefault()
                              e.stopPropagation()
                              const compSlug = rel.company.toLowerCase().includes("яндекс")
                                ? "yandex"
                                : rel.company.toLowerCase().includes("сбер")
                                ? "sber"
                                : rel.company.toLowerCase().includes("тинькофф") || rel.company.toLowerCase().includes("т-банк")
                                ? "tbank"
                                : rel.company.toLowerCase().includes("авито")
                                ? "avito"
                                : "yandex"
                              window.open(`/companies/${compSlug}`, "_blank")
                            }}
                            className="font-['Inter'] font-semibold text-base leading-6 text-[#0A0A0A] truncate hover:underline cursor-pointer"
                          >
                            {rel.company}
                          </span>
                          <span className="font-['Inter'] font-medium text-xs leading-4 text-[#737373] truncate">
                            {rel.profession || "Developer"}
                          </span>
                        </div>
                      </div>

                      <div className={`flex items-center gap-1.5 shrink-0 transition-colors ${
                        viewedVacancies.includes(rel.id) ? "text-[#163300]" : "text-[#737373]"
                      }`}>
                        <Eye className={`size-4 stroke-[1.8] ${
                          viewedVacancies.includes(rel.id) ? "text-[#163300]" : "text-[#737373]"
                        }`} />
                        <span className={`font-['Inter'] text-xs ${
                          viewedVacancies.includes(rel.id) ? "font-semibold text-[#163300]" : "font-medium text-[#737373]"
                        }`}>
                          {viewedVacancies.includes(rel.id) ? 1 : 0}
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: STICKY SIDEBAR (Figma 117:4163 - 332px) ================= */}
          <aside className="w-full lg:w-[332px] shrink-0 flex flex-col gap-5 sticky top-4 self-start">
            {/* Card 1: Company Profile (Figma 117:4164) */}
            <div className="w-full bg-white rounded-[16px] p-5 border border-[#F2F5F4] shadow-xs flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                {/* Logo + Name */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className="size-10 rounded-[8px] overflow-hidden shrink-0 shadow-2xs">
                    <CompanyLogo company={vacancy.company} logoUrl={vacancy.companyLogo} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-['Inter'] font-semibold text-base leading-6 text-[#0A0A0A] truncate">
                      {vacancy.company}
                    </span>
                    <span className="font-['Inter'] font-medium text-xs leading-4 text-[#737373] truncate">
                      {vacancy.profession || "Developer"}
                    </span>
                  </div>
                </div>

                {/* Company Description */}
                <p className="font-['Inter'] text-sm leading-[20px] text-[#0A0A0A]">
                  {matchedCompany?.description ||
                    "Компания, которая развивает самую популярную в России поисковую систему и десятки других сервисов"}
                </p>
              </div>

              {/* Show More Button */}
              <button
                type="button"
                onClick={() => router.push(`/companies/${compSlug}`)}
                className="w-full h-11 rounded-[8px] bg-[#F2F5F4] hover:bg-[#E5EAE8] text-[#163300] font-medium text-base transition-colors flex items-center justify-center cursor-pointer"
              >
                Показать больше
              </button>
            </div>

            {/* Card 2: Skills / Tags (Figma 117:4176) */}
            <div className="w-full bg-white rounded-[16px] p-5 border border-[#F2F5F4] shadow-xs flex flex-col gap-3.5">
              <h4 className="font-['Inter'] font-semibold text-base text-[#0A0A0A]">
                Навыки
              </h4>
              <div className="flex flex-wrap gap-2">
                {skillTags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center h-7 px-3 py-1 rounded-[6px] bg-[#F2F5F4] text-xs font-medium text-[#0A0A0A]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Card 3: Apply Action (Figma 117:4190) */}
            <div className="w-full bg-white rounded-[16px] p-5 border border-[#F2F5F4] shadow-xs flex flex-col justify-between gap-4">
              <p className="font-['Inter'] text-sm leading-[20px] text-[#0A0A0A]">
                Нажмите кнопку «Откликнуться» прямо сейчас
              </p>
              <button
                type="button"
                onClick={() => setIsApplyOpen(true)}
                className="w-full h-[52px] rounded-[16px] bg-[#9FE870] hover:bg-[#8ee05d] text-[#163300] font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-[0.98]"
              >
                <Send className="size-4" />
                <span>Откликнуться</span>
              </button>
            </div>

            {/* Card 4: Messengers Subscription (Figma 132:3895) */}
            <div className="w-full bg-[#163300] rounded-[16px] p-6 border border-[#F2F5F4] shadow-xs flex flex-col gap-5 text-white">
              <h4 className="font-['Inter'] font-medium text-[24px] leading-[30px] text-white">
                Ежедневные подборки вакансий в мессенджерах
              </h4>

              <div className="flex flex-col gap-2.5">
                <a
                  href="https://t.me/jobyte"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 rounded-[8px] bg-white/10 hover:bg-white/20 text-white font-medium text-base transition-colors flex items-center justify-center gap-2 border border-white/15"
                >
                  <MessageCircle className="size-4" />
                  <span>Вакансии в TG</span>
                </a>
                <a
                  href="https://t.me/jobyte_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 rounded-[8px] bg-[#9FE870] hover:bg-[#8CD85E] text-[#163300] font-semibold text-base transition-colors flex items-center justify-center gap-2"
                >
                  <span>Вакансии в MAX</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Navigation Modal */}
      <NavigationModal isOpen={isNavOpen} onClose={() => setIsNavOpen(false)} />

      {/* Direct Apply Modal */}
      <DirectApplyModal
        isOpen={isApplyOpen}
        onClose={() => setIsApplyOpen(false)}
        vacancy={vacancy}
      />
    </div>
  )
}

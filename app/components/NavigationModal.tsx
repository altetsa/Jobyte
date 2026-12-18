"use client"

import React, { useEffect, useState } from "react"
import Link from "@/src/lib/next-link"
import { useRouter } from "@/src/lib/next-navigation"

interface NavigationModalProps {
  isOpen: boolean
  onClose: () => void
  onNavigate?: (section: string) => void
}

interface MenuItem {
  label: string
  count?: string
  href?: string
}

const menuItems: MenuItem[] = [
  { label: "Главная", href: "/" },
  { label: "Вакансии", count: "+788", href: "/vacancies" },
  { label: "Резюме", count: "+55", href: "/resumes" },
  { label: "Менторы", count: "+33", href: "/mentors" },
  { label: "Компании", count: "4829", href: "/companies" },
  { label: "Рекрутерам", count: "+18", href: "/recruiters" },
  { label: "Поддержка", href: "mailto:hello@jobyte.ru" },
]

const socialLinks = [
  { name: "Telegram", url: "https://t.me/jobyte_jobs" },
  { name: "Linkedin", url: "https://linkedin.com/company/jobyte" },
  { name: "Max", url: "https://max.ru/jobyte" },
  { name: "Habr", url: "https://habr.com/ru/companies/jobyte" },
]

/**
 * Astryx Drawer Navigation Component (Meta Design System - astryx.atmeta.com/components/Drawer)
 * Accessible side sheet drawer with keyboard trap (Escape), live local time, and clean navigation.
 */
export const NavigationModal: React.FC<NavigationModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const router = useRouter()
  const [moscowTime, setMoscowTime] = useState({ time: "3:26", period: "PM" })

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date()
        const options: Intl.DateTimeFormatOptions = {
          timeZone: "Europe/Moscow",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }
        const formatted = new Intl.DateTimeFormat("en-US", options).format(now)
        const parts = formatted.split(" ")
        if (parts.length >= 2) {
          setMoscowTime({ time: parts[0], period: parts[1] })
        }
      } catch {
        // Fallback default
      }
    }
    updateTime()
    const interval = setInterval(updateTime, 30000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "hidden"
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "unset"
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Astryx Backdrop Overlay */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-200 animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Astryx Drawer Container */}
      <div
        className="fixed z-50 bg-white rounded-2xl shadow-2xl flex flex-col justify-between overflow-y-auto overscroll-contain transition-transform duration-250 ease-out animate-in slide-in-from-right
          inset-2 sm:inset-3 md:inset-auto md:right-3 md:top-3 md:bottom-3 md:w-[460px] lg:w-[480px] md:max-w-[calc(100vw-24px)]
          p-5 sm:p-6 lg:p-7 select-none border border-black/[0.08]"
        role="dialog"
        aria-modal="true"
        aria-label="Навигация Jobyte"
      >
        {/* Top Header / Control Panel */}
        <div className="flex flex-col gap-4 sm:gap-5 w-full shrink-0">
          {/* Row 1: Brand / Time + Astryx Close Button */}
          <div className="flex items-center justify-between w-full">
            {/* Brand Logo (Visible on mobile) */}
            <div className="md:hidden h-[33.4px] w-[91.7px] relative shrink-0">
              <img
                src="/assets/b7968.svg"
                alt="Jobyte"
                className="w-full h-full object-contain block"
              />
            </div>

            {/* Location + Time on tablet/desktop */}
            <div className="hidden md:flex items-center gap-2">
              <div className="size-[20px] shrink-0">
                <img
                  src="/assets/ad71b.svg"
                  alt=""
                  className="w-full h-full object-contain block"
                />
              </div>
              <span className="font-['Inter:Medium'] font-medium text-[15px] sm:text-[16px] leading-[24px] text-[#163300]">
                Москва, Россия
              </span>
              <div className="bg-[#163300] px-2 py-0.5 rounded-full flex items-center justify-center shrink-0">
                <span className="font-['Inter:Semi_Bold'] font-semibold text-[13px] leading-[18px] text-[#9fe870]">
                  {moscowTime.time}
                </span>
              </div>
              <span className="font-['Inter:Medium'] font-medium text-[15px] text-[#163300]">
                {moscowTime.period}
              </span>
            </div>

            {/* Close Button: "Close" label + circular hover button */}
            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] rounded-full p-1"
              aria-label="Закрыть меню"
            >
              <span className="font-['Inter:Medium'] font-medium text-[15px] text-[#163300] group-hover:text-black transition-colors">
                Close
              </span>
              <div className="bg-[#f8f7f1] rounded-full size-[34px] sm:size-[36px] flex items-center justify-center group-hover:bg-black/10 active:scale-95 transition-all border border-black/5">
                <div className="size-[14px] relative">
                  <img
                    src="/assets/525e5.svg"
                    alt=""
                    className="w-full h-full object-contain block group-hover:rotate-90 transition-transform duration-200"
                  />
                </div>
              </div>
            </button>
          </div>

          {/* Row 2 (Mobile only): Location + Time */}
          <div className="md:hidden flex items-center gap-2 pt-1">
            <div className="size-[18px] shrink-0">
              <img
                src="/assets/ad71b.svg"
                alt=""
                className="w-full h-full object-contain block"
              />
            </div>
            <span className="font-['Inter:Medium'] font-medium text-[14px] text-[#163300]">
              Москва, Россия
            </span>
            <div className="bg-[#163300] px-2 py-0.5 rounded-full flex items-center justify-center shrink-0">
              <span className="font-['Inter:Semi_Bold'] font-semibold text-[12px] text-[#9fe870]">
                {moscowTime.time}
              </span>
            </div>
            <span className="font-['Inter:Medium'] font-medium text-[14px] text-[#163300]">
              {moscowTime.period}
            </span>
          </div>
        </div>

        {/* Middle: Navigation Items */}
        <nav
          className="flex flex-col items-start gap-1 sm:gap-2 my-auto py-6 sm:py-8 w-full"
          aria-label="Главные разделы"
        >
          {menuItems.map((item) => {
            const inner = (
              <>
                <span className="font-['Inter:Regular'] font-normal text-[28px] sm:text-[34px] md:text-[38px] leading-[1.15] text-[#163300] tracking-[-0.5px] group-hover:text-black transition-colors">
                  {item.label}
                </span>
                {item.count && (
                  <span className="bg-[#f8f7f1] border border-black/10 px-2 py-0.5 rounded-md text-[12px] font-mono font-medium text-[#163300] self-start mt-1.5 shadow-2xs">
                    {item.count}
                  </span>
                )}
              </>
            )

            if (item.href?.startsWith("mailto:") || item.href?.startsWith("http")) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    onClose()
                  }}
                  className="flex items-center gap-2.5 sm:gap-3 py-1.5 sm:py-2 text-left group cursor-pointer focus:outline-none transition-transform hover:translate-x-1.5 w-full"
                >
                  {inner}
                </a>
              )
            }

            if (item.href) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    onClose()
                  }}
                  className="flex items-center gap-2.5 sm:gap-3 py-1.5 sm:py-2 text-left group cursor-pointer focus:outline-none transition-transform hover:translate-x-1.5 w-full"
                >
                  {inner}
                </Link>
              )
            }

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  onNavigate?.(item.label)
                  onClose()
                }}
                className="flex items-center gap-2.5 sm:gap-3 py-1.5 sm:py-2 text-left group cursor-pointer focus:outline-none transition-transform hover:translate-x-1.5 w-full"
              >
                {inner}
              </button>
            )
          })}
        </nav>

        {/* Bottom Section: Social Communities + Contact Email */}
        <div className="flex flex-col gap-4 sm:gap-5 pt-4 border-t border-black/5 w-full shrink-0">
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 w-full">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between h-[38px] group text-[#163300] hover:text-black transition-colors cursor-pointer"
              >
                <span className="font-['Inter:Regular'] text-[15px] sm:text-[16px] leading-[24px]">
                  Мы в{" "}
                  <strong className="font-['Inter:Bold'] font-bold">
                    {social.name}
                  </strong>
                </span>
                <div className="size-[18px] shrink-0 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <img
                    src="/assets/f139c.svg"
                    alt=""
                    className="w-full h-full object-contain block"
                  />
                </div>
              </a>
            ))}
          </div>

          <a
            href="mailto:hello@jobyte.ru"
            className="flex items-center gap-2.5 text-[#163300] hover:text-black transition-colors group cursor-pointer w-fit text-sm sm:text-base font-medium"
          >
            <span>hello@jobyte.ru</span>
            <div className="size-[16px] shrink-0 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
              <img
                src="/assets/f139c.svg"
                alt=""
                className="w-full h-full object-contain block"
              />
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}

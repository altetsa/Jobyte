"use client"

import React, { useEffect, useState } from "react"

interface NavigationModalProps {
  isOpen: boolean
  onClose: () => void
  onNavigate: (section: string) => void
}

interface MenuItem {
  label: string
  count?: string
}

const menuItems: MenuItem[] = [
  { label: "Вакансии", count: "+788" },
  { label: "Резюме", count: "+55" },
  { label: "Менторы", count: "+33" },
  { label: "Компании", count: "4829" },
  { label: "Рекрутерам" },
  { label: "Поддержка" },
]

const socialLinks = [
  { name: "Telegram", url: "https://t.me/jobyte" },
  { name: "Linkedin", url: "https://linkedin.com/company/jobyte" },
  { name: "Max", url: "https://max.ru/jobyte" },
  { name: "Habr", url: "https://habr.com/ru/companies/jobyte" },
]

export const NavigationModal: React.FC<NavigationModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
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
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-[#0a0a0a]/60 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Side Drawer Container: Right slide-in on tablet/desktop, full rounded panel on mobile */}
      <div
        className="fixed z-50 bg-white rounded-[16px] shadow-2xl flex flex-col justify-between overflow-y-auto overscroll-contain transition-transform duration-300 ease-out animate-in slide-in-from-right
          inset-2 sm:inset-3 md:inset-auto md:right-3 md:top-3 md:bottom-3 md:w-[460px] lg:w-[480px] md:max-w-[calc(100vw-24px)]
          p-5 sm:p-6 lg:p-7 select-none border border-black/[0.04]"
        role="dialog"
        aria-modal="true"
        aria-label="Навигация Jobyte"
      >
        {/* Top Header / Control Panel */}
        <div className="flex flex-col gap-4 sm:gap-5 w-full shrink-0">
          {/* Row 1: Mobile brand + Close button */}
          <div className="flex items-center justify-between w-full">
            {/* Brand Logo (Visible on mobile) */}
            <div className="md:hidden h-[33.4px] w-[91.7px] relative shrink-0">
              <img
                src="/assets/b7968.svg"
                alt="Jobyte"
                className="w-full h-full object-contain block"
              />
            </div>

            {/* Location + Time on tablet/desktop (Row 1 Left) */}
            <div className="hidden md:flex items-center gap-2">
              <div className="size-[20px] shrink-0">
                <img
                  src="/assets/ad71b.svg"
                  alt=""
                  className="w-full h-full object-contain block"
                />
              </div>
              <span className="font-['Inter:Medium'] font-medium text-[16px] leading-[24px] text-[#163300]">
                Москва, Россия
              </span>
              <div className="bg-[#163300] px-2 py-0.5 rounded-[16px] flex items-center justify-center shrink-0">
                <span className="font-['Inter:Semi_Bold'] font-semibold text-[14px] leading-[20px] text-[#9fe870] tracking-[-0.084px]">
                  {moscowTime.time}
                </span>
              </div>
              <span className="font-['Inter:Medium'] font-medium text-[16px] leading-[24px] text-[#163300]">
                {moscowTime.period}
              </span>
            </div>

            {/* Close Button: "Close" text + circular border button */}
            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer focus:outline-none"
              aria-label="Закрыть меню"
            >
              <span className="font-['Inter:Medium'] font-medium text-[16px] leading-[24px] text-[#163300] group-hover:text-black transition-colors">
                Close
              </span>
              <div className="size-[38px] md:size-[44px] rounded-full border border-[#163300] flex items-center justify-center group-hover:bg-[#163300]/5 group-hover:scale-105 active:scale-95 transition-all duration-200">
                <div className="size-[14px] md:size-[15px] relative">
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
            <div className="size-[20px] shrink-0">
              <img
                src="/assets/ad71b.svg"
                alt=""
                className="w-full h-full object-contain block"
              />
            </div>
            <span className="font-['Inter:Medium'] font-medium text-[16px] leading-[24px] text-[#163300]">
              Москва, Россия
            </span>
            <div className="bg-[#163300] px-2 py-0.5 rounded-[16px] flex items-center justify-center shrink-0">
              <span className="font-['Inter:Semi_Bold'] font-semibold text-[14px] leading-[20px] text-[#9fe870] tracking-[-0.084px]">
                {moscowTime.time}
              </span>
            </div>
            <span className="font-['Inter:Medium'] font-medium text-[16px] leading-[24px] text-[#163300]">
              {moscowTime.period}
            </span>
          </div>
        </div>

        {/* Middle: Navigation Items */}
        <nav
          className="flex flex-col items-start gap-1 sm:gap-2 my-auto py-6 sm:py-8 w-full"
          aria-label="Главные разделы"
        >
          {menuItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                onNavigate(item.label)
                onClose()
              }}
              className="flex items-center gap-2.5 sm:gap-3 py-1.5 sm:py-2 text-left group cursor-pointer focus:outline-none transition-transform hover:translate-x-1.5"
            >
              <span className="font-['Inter:Regular'] font-normal text-[30px] sm:text-[36px] md:text-[40px] lg:text-[44px] leading-[1.15] text-[#163300] tracking-[-0.528px] group-hover:text-black transition-colors">
                {item.label}
              </span>
              {item.count && (
                <span className="bg-[#f8f7f1] border border-[#e5e5e5] px-1.5 py-0.5 rounded-[6px] text-[12px] font-['Geist_Mono:Medium'] font-medium leading-[16px] text-[#0a0a0a] self-start mt-1 shadow-2xs">
                  {item.count}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom Section: Social Communities + Contact Email */}
        <div className="flex flex-col gap-4 sm:gap-6 pt-4 border-t border-black/5 w-full shrink-0">
          {/* Social Links (2x2 grid on mobile/tablet or right-aligned) */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 sm:gap-y-2.5 w-full">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between h-[40px] group text-[#163300] hover:text-black transition-colors cursor-pointer"
              >
                <span className="font-['Inter:Regular'] text-[16px] sm:text-[18px] leading-[28px] tracking-[-0.108px]">
                  Мы в{" "}
                  <strong className="font-['Inter:Bold'] font-bold">
                    {social.name}
                  </strong>
                </span>
                <div className="size-[20px] shrink-0 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <img
                    src="/assets/f139c.svg"
                    alt=""
                    className="w-full h-full object-contain block"
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Contact Email */}
          <a
            href="mailto:hello@jobyte.ru"
            className="flex items-center gap-3 text-[#163300] hover:text-black transition-colors group cursor-pointer w-fit"
          >
            <span className="font-['Inter:Regular'] text-[17px] sm:text-[18px] leading-[28px] tracking-[-0.108px]">
              hello@jobyte.ru
            </span>
            <div className="size-[20px] shrink-0 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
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

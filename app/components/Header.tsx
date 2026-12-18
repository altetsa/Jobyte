"use client"

import React from "react"
import Link from "@/src/lib/next-link"

export interface HeaderProps {
  onOpenMenu?: () => void
  activePage?: "home" | "vacancies" | "mentors" | "b2b" | "companies" | "resumes"
  onNavigateSection?: (section: string) => void
}

/**
 * Universal Header Component strictly matching Figma design & Astryx standards
 * Left: Brand Logo (Jobyte)
 * Right: Menu trigger (opens Astryx Navigation drawer)
 * Strictly identical on ALL pages — zero badges, zero "На главную" buttons, zero section labels.
 */
export const Header: React.FC<HeaderProps> = ({
  onOpenMenu,
}) => {
  return (
    <header className="w-full flex items-center justify-between relative z-20 py-2 sm:py-3.5 select-none">
      {/* Brand Logo strictly alone */}
      <div className="flex items-center">
        <Link
          href="/"
          className="h-[18px] sm:h-[20px] w-auto relative shrink-0 transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] rounded-lg flex items-center"
          aria-label="Jobyte Главная"
        >
          <img
            src="/assets/jobyte_logo.svg"
            alt="Jobyte"
            className="h-[18px] sm:h-[20px] w-auto object-contain block"
          />
        </Link>
      </div>

      {/* Right Controls: Menu Trigger strictly alone */}
      <div className="flex items-center">
        <button
          type="button"
          onClick={onOpenMenu}
          className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] rounded-full p-0.5 select-none"
          aria-label="Открыть навигационное меню"
        >
          <span className="font-['Inter:Medium'] font-medium text-[15px] sm:text-[16px] leading-[24px] text-[#163300] group-hover:text-black transition-colors">
            Menu
          </span>
          <div className="bg-white rounded-full size-[36px] sm:size-[40px] lg:size-[42px] flex items-center justify-center shadow-xs group-hover:shadow group-hover:scale-105 active:scale-95 transition-all duration-200 border border-black/[0.06]">
            <div className="size-[14px] sm:size-[15px] relative">
              <img
                src="/assets/396fe.svg"
                alt=""
                className="w-full h-full object-contain block group-hover:rotate-90 transition-transform duration-300"
              />
            </div>
          </div>
        </button>
      </div>
    </header>
  )
}

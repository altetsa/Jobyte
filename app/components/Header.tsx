"use client"

import React, { useState } from "react"

interface HeaderProps {
  onOpenMenu?: () => void
}

export const Header: React.FC<HeaderProps> = ({ onOpenMenu }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleMenuClick = () => {
    if (onOpenMenu) {
      onOpenMenu()
    } else {
      setIsMenuOpen(!isMenuOpen)
    }
  }

  return (
    <header className="w-full flex items-center justify-between relative z-20">
      {/* Jobyte Logo */}
      <a
        href="/"
        className="h-[33.4px] w-[91.7px] relative shrink-0 transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163300]"
        aria-label="Jobyte Homepage"
      >
        <img
          src="/assets/d3815.svg"
          alt="Jobyte"
          className="w-full h-full object-contain block"
        />
      </a>

      {/* Menu Action */}
      <button
        type="button"
        onClick={handleMenuClick}
        className="flex items-center gap-3 sm:gap-3.5 group cursor-pointer focus:outline-none select-none"
        aria-label="Open navigation menu"
      >
        <span className="font-['Inter:Medium'] font-medium text-[16px] leading-[24px] text-[#163300] select-none group-hover:text-black transition-colors">
          Menu
        </span>
        <div className="bg-white rounded-full size-[38px] sm:size-[42px] lg:size-[44px] flex items-center justify-center shadow-xs group-hover:shadow group-hover:scale-105 active:scale-95 transition-all duration-200 border border-black/[0.04]">
          <div className="size-[14px] sm:size-[15px] relative">
            <img
              src="/assets/396fe.svg"
              alt=""
              className="w-full h-full object-contain block group-hover:rotate-90 transition-transform duration-300"
            />
          </div>
        </div>
      </button>
    </header>
  )
}

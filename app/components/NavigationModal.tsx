import React, { useEffect } from "react"

interface NavigationModalProps {
  isOpen: boolean
  onClose: () => void
  onNavigate: (section: string) => void
}

export const NavigationModal: React.FC<NavigationModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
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

  const links = [
    { label: "Вакансии", desc: "Закрытые предложения от топ-компаний" },
    { label: "Менторы", desc: "Подготовка к собеседованиям и офферам" },
    { label: "Я2B решения", desc: "Инструменты найма без лишних трат" },
    { label: "О сервисе Jobyte", desc: "Как устроена наша экосистема" },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-[520px] bg-white rounded-[24px] p-6 sm:p-8 shadow-2xl border border-black/5 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-black/5">
          <div className="h-[28px] w-[77px] relative">
            <img
              src="/assets/d3815.svg"
              alt="Jobyte"
              className="w-full h-full object-contain block"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="size-9 rounded-full bg-[#f2f5f4] hover:bg-black/10 flex items-center justify-center text-[#163300] transition-colors cursor-pointer"
            aria-label="Close menu"
          >
            <svg
              className="size-5"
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

        {/* Navigation Links */}
        <div className="py-4 flex flex-col gap-2">
          {links.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => {
                onNavigate(link.label)
                onClose()
              }}
              className="w-full text-left p-3.5 rounded-xl hover:bg-[#f8f7f1] active:bg-[#f2f5f4] transition-all group flex items-center justify-between cursor-pointer"
            >
              <div>
                <p className="font-['Inter:Semi_Bold'] font-semibold text-[17px] text-[#163300] group-hover:text-black">
                  {link.label}
                </p>
                <p className="font-['Inter:Regular'] text-[13px] text-[#868685]">
                  {link.desc}
                </p>
              </div>
              <div className="size-8 rounded-full bg-white flex items-center justify-center shadow-xs group-hover:translate-x-1 transition-transform">
                <img src="/assets/911b9.svg" alt="" className="size-4" />
              </div>
            </button>
          ))}
        </div>

        {/* Actions Footer */}
        <div className="pt-4 border-t border-black/5 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => {
              onNavigate("Стать ментором")
              onClose()
            }}
            className="flex-1 py-3 px-4 rounded-xl bg-[#163300] text-white font-['Inter:Semi_Bold'] font-semibold text-[14px] hover:bg-black active:scale-98 transition-all cursor-pointer text-center"
          >
            Стать ментором
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigate("Разместить вакансию")
              onClose()
            }}
            className="flex-1 py-3 px-4 rounded-xl bg-[#f8f7f1] text-[#163300] font-['Inter:Semi_Bold'] font-semibold text-[14px] hover:bg-[#eceade] active:scale-98 transition-all cursor-pointer text-center"
          >
            Разместить вакансию
          </button>
        </div>
      </div>
    </div>
  )
}

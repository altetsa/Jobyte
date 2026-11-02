"use client"

import React, { useState } from "react"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { VacancyCard } from "./components/VacancyCard"
import { MentorsCard } from "./components/MentorsCard"
import { B2BCard } from "./components/B2BCard"
import { NavigationModal } from "./components/NavigationModal"
import { DetailModal } from "./components/DetailModal"

export default function Page() {
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<"vacancies" | "mentors" | "b2b">(
    "vacancies",
  )
  const [modalState, setModalState] = useState<{
    isOpen: boolean
    category: "vacancy" | "mentor" | "b2b" | "info" | null
    title: string
  }>({
    isOpen: false,
    category: null,
    title: "",
  })

  const handleOpenVacancy = (title: string) => {
    setModalState({
      isOpen: true,
      category: "vacancy",
      title: title || "Вакансии Jobyte",
    })
  }

  const handleOpenMentor = (mentorName: string) => {
    setModalState({
      isOpen: true,
      category: "mentor",
      title: mentorName || "Менторская программа",
    })
  }

  const handleOpenB2B = () => {
    setModalState({
      isOpen: true,
      category: "b2b",
      title: "Я2B: Платформа для HR-команд",
    })
  }

  const handleNavigate = (section: string) => {
    if (section === "Вакансии") handleOpenVacancy("Все закрытые вакансии")
    else if (section === "Менторы") handleOpenMentor("Каталог всех менторов")
    else if (section.includes("Я2B")) handleOpenB2B()
    else {
      setModalState({
        isOpen: true,
        category: "info",
        title: section,
      })
    }
  }

  return (
    <div className="h-screen h-dvh max-h-screen w-full bg-[#f2f5f4] text-[#163300] relative overflow-hidden flex flex-col justify-between selection:bg-[#9fe870] selection:text-[#163300]">
      {/* Global Noise Overlay Texture */}
      <div className="fixed inset-0 mix-blend-overlay opacity-60 pointer-events-none z-0">
        <img
          src="/assets/9ff3d.png"
          alt=""
          className="w-full h-full object-cover block"
        />
      </div>

      {/* Main Page Container */}
      <div className="relative z-10 w-full h-full max-h-screen overflow-hidden flex flex-col justify-between px-4 sm:px-6 md:px-10 lg:px-12 xl:px-[64px] pt-3 sm:pt-4 lg:pt-5 xl:pt-6 pb-2.5 sm:pb-3.5 lg:pb-5 xl:pb-6">
        {/* Header / Navigation Bar: Spans full width with 64px padding at screen edges on desktop */}
        <Header onOpenMenu={() => setIsNavOpen(true)} />

        {/* Hero Section: Centered */}
        <div className="w-full max-w-[1440px] mx-auto flex-1 min-h-0 flex flex-col justify-center my-auto">
          <Hero />
        </div>

        {/* CTA Cards Section: Natural card height with responsive layout compensation */}
        <section
          className="w-full max-w-[1440px] mx-auto shrink-0 flex flex-col justify-end mt-auto pt-1 sm:pt-2 lg:pt-3 xl:pt-4"
          aria-label="Направления Jobyte"
        >
          {/* Mobile & Tablet Segmented Selector (< 1024px) to fit 100% without scroll */}
          <div className="lg:hidden flex items-center justify-center gap-1.5 p-1 bg-black/5 rounded-full mb-2.5 sm:mb-3.5 w-fit mx-auto shrink-0 select-none">
            <button
              type="button"
              onClick={() => setActiveTab("vacancies")}
              className={`px-3.5 py-1 rounded-full text-[13px] font-['Inter:Semi_Bold'] font-semibold transition-all cursor-pointer ${
                activeTab === "vacancies"
                  ? "bg-white text-[#163300] shadow-xs"
                  : "text-[#454745] hover:text-[#163300]"
              }`}
            >
              Вакансии
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("mentors")}
              className={`px-3.5 py-1 rounded-full text-[13px] font-['Inter:Semi_Bold'] font-semibold transition-all cursor-pointer ${
                activeTab === "mentors"
                  ? "bg-white text-[#163300] shadow-xs"
                  : "text-[#454745] hover:text-[#163300]"
              }`}
            >
              Менторы
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("b2b")}
              className={`px-3.5 py-1 rounded-full text-[13px] font-['Inter:Semi_Bold'] font-semibold transition-all cursor-pointer ${
                activeTab === "b2b"
                  ? "bg-[#163300] text-white shadow-xs"
                  : "text-[#454745] hover:text-[#163300]"
              }`}
            >
              Я2B
            </button>
          </div>

          {/* Mobile & Tablet Card View (< 1024px) */}
          <div className="lg:hidden w-full h-[390px] sm:h-[430px] md:h-[460px] max-h-[480px]">
            {activeTab === "vacancies" && (
              <div className="w-full h-full animate-in fade-in duration-200">
                <VacancyCard onSelectVacancy={handleOpenVacancy} />
              </div>
            )}
            {activeTab === "mentors" && (
              <div className="w-full h-full animate-in fade-in duration-200">
                <MentorsCard onSelectMentor={handleOpenMentor} />
              </div>
            )}
            {activeTab === "b2b" && (
              <div className="w-full h-full animate-in fade-in duration-200">
                <B2BCard onOpenB2B={handleOpenB2B} />
              </div>
            )}
          </div>

          {/* Desktop 3-Column Grid (>= 1024px) */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-4 lg:gap-5 xl:gap-6 w-full h-[460px] xl:h-[500px] max-h-[min(500px,calc(100dvh-220px))] items-stretch">
            {/* 1. Vacancies Card */}
            <div className="w-full h-full max-h-[500px]">
              <VacancyCard onSelectVacancy={handleOpenVacancy} />
            </div>

            {/* 2. Mentors Card */}
            <div className="w-full h-full max-h-[500px]">
              <MentorsCard onSelectMentor={handleOpenMentor} />
            </div>

            {/* 3. B2B Card */}
            <div className="w-full h-full max-h-[500px]">
              <B2BCard onOpenB2B={handleOpenB2B} />
            </div>
          </div>
        </section>
      </div>

      {/* Navigation Modal Drawer */}
      <NavigationModal
        isOpen={isNavOpen}
        onClose={() => setIsNavOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Interactive Detail & Contact Modal */}
      <DetailModal
        isOpen={modalState.isOpen}
        onClose={() =>
          setModalState({ isOpen: false, category: null, title: "" })
        }
        category={modalState.category}
        title={modalState.title}
      />
    </div>
  )
}

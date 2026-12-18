"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "@/src/lib/next-navigation"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { VacancyCard } from "./components/VacancyCard"
import { MentorsCard } from "./components/MentorsCard"
import { B2BCard } from "./components/B2BCard"
import { NavigationModal } from "./components/NavigationModal"
import { DetailModal } from "./components/DetailModal"

/**
 * Astryx Home Page (Meta Design System - astryx.atmeta.com)
 * Strict layout according to Figma frame:
 * - Top Header: Brand logo + Menu button (clean, no extra center menu bar)
 * - Hero: Centered with authentic stickers & micro-tagline
 * - 3 Interactive CTA Cards: Vacancies, Mentors, B2B in expanded wide container
 */
export default function Page() {
  const router = useRouter()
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

  // Prevent any window/body scrolling and eliminate scrollbar gutter on home page
  useEffect(() => {
    const origHtmlOverflow = document.documentElement.style.overflow
    const origBodyOverflow = document.body.style.overflow
    const origScrollbarGutter = document.documentElement.style.scrollbarGutter
    document.documentElement.style.overflow = "hidden"
    document.body.style.overflow = "hidden"
    document.documentElement.style.scrollbarGutter = "auto"
    document.body.style.scrollbarGutter = "auto"
    return () => {
      document.documentElement.style.overflow = origHtmlOverflow
      document.body.style.overflow = origBodyOverflow
      document.documentElement.style.scrollbarGutter = origScrollbarGutter
      document.body.style.overflow = ""
    }
  }, [])

  const handleOpenVacancy = (title: string) => {
    router.push("/vacancies")
  }

  const handleOpenMentor = (mentorName?: string) => {
    router.push("/mentors")
  }

  const handleOpenB2B = () => {
    router.push("/recruiters")
  }

  const handleNavigate = (section: string) => {
    if (section === "Главная") {
      setIsNavOpen(false)
    } else if (section === "Вакансии") {
      router.push("/vacancies")
    } else if (section === "Резюме") {
      router.push("/resumes")
    } else if (section === "Менторы") {
      router.push("/mentors")
    } else if (section === "Компании") {
      router.push("/companies")
    } else if (section.includes("Рекрутер") || section.includes("B2B")) {
      router.push("/recruiters")
    } else {
      setModalState({
        isOpen: true,
        category: "info",
        title: section,
      })
    }
  }

  return (
    <div className="fixed inset-0 w-screen h-screen h-dvh max-h-dvh bg-[#f2f5f4] text-[#163300] overflow-hidden flex flex-col justify-between selection:bg-[#9fe870] selection:text-[#163300]">
      {/* Global Noise Overlay Texture: 100vw x 100vh true full-screen */}
      <div className="fixed inset-0 w-screen h-screen mix-blend-overlay opacity-60 pointer-events-none z-0">
        <img
          src="/assets/9ff3d.png"
          alt=""
          className="w-full h-full object-cover block min-w-full min-h-full"
        />
      </div>

      {/* Main Page Container: Locked width and padding matching /vacancies */}
      <div className="relative z-10 w-full max-w-[1720px] 2xl:max-w-[1840px] mx-auto h-full max-h-screen overflow-hidden flex flex-col justify-between px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 pt-3 sm:pt-4 pb-2.5 sm:pb-3.5 lg:pb-5 xl:pb-6">
        {/* Universal Astryx TopNav / Header: Clean with only Logo and Menu */}
        <Header
          activePage="home"
          onOpenMenu={() => setIsNavOpen(true)}
          onNavigateSection={handleNavigate}
        />

        {/* Hero Section: Centered */}
        <div className="w-full flex-1 min-h-0 flex flex-col justify-center my-auto">
          <Hero />
        </div>

        {/* CTA Cards Section: Natural card height with responsive layout */}
        <section
          className="w-full shrink-0 flex flex-col justify-end mt-auto pt-1 sm:pt-2 lg:pt-3 xl:pt-4"
          aria-label="Направления Jobyte"
        >
          {/* Mobile & Tablet Segmented Selector (< 1024px) */}
          <div className="lg:hidden flex items-center justify-center gap-1.5 p-1 bg-black/[0.04] rounded-full mb-2.5 sm:mb-3.5 w-fit mx-auto shrink-0 select-none border border-black/[0.04]">
            <button
              type="button"
              onClick={() => setActiveTab("vacancies")}
              className={`px-3.5 py-1 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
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
              className={`px-3.5 py-1 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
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
              className={`px-3.5 py-1 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                activeTab === "b2b"
                  ? "bg-[#163300] text-white shadow-xs"
                  : "text-[#454745] hover:text-[#163300]"
              }`}
            >
              B2B
            </button>
          </div>

          {/* Mobile & Tablet Card View (< 1024px) */}
          <div className="lg:hidden w-full max-w-[380px] sm:max-w-[420px] mx-auto h-[380px] sm:h-[410px] md:h-[430px]">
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

          {/* Desktop 3-Column Grid (>= 1024px) with controlled max-width and equal spacing */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-4 lg:gap-5 xl:gap-5 w-full max-w-[1240px] xl:max-w-[1300px] 2xl:max-w-[1360px] mx-auto h-[390px] lg:h-[410px] xl:h-[430px] max-h-[min(450px,calc(100dvh-220px))] items-stretch">
            {/* 1. Vacancies Card */}
            <div className="w-full h-full min-w-0">
              <VacancyCard onSelectVacancy={handleOpenVacancy} />
            </div>

            {/* 2. Mentors Card */}
            <div className="w-full h-full min-w-0">
              <MentorsCard onSelectMentor={handleOpenMentor} />
            </div>

            {/* 3. B2B Card */}
            <div className="w-full h-full min-w-0">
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

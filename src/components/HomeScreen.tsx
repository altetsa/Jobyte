import React, { useState } from "react"
import { Header } from "../../app/components/Header"
import { Hero } from "../../app/components/Hero"
import { VacancyCard } from "../../app/components/VacancyCard"
import { MentorsCard } from "../../app/components/MentorsCard"
import { B2BCard } from "../../app/components/B2BCard"
import { NavigationModal } from "../../app/components/NavigationModal"
import { DetailModal } from "../../app/components/DetailModal"

type ModalType = "vacancies" | "mentors" | "b2b" | null
type MobileTab = "vacancies" | "mentors" | "b2b"

export default function HomeScreen() {
  const [activeModal, setActiveModal] = useState<ModalType>(null)
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<MobileTab>("vacancies")

  const handleNavigate = (path: string) => {
    setIsNavOpen(false)
    setActiveModal(null)
    window.location.href = path
  }

  return (
    <div className="w-full min-h-screen bg-[#f2f5f4] text-[#163300] flex flex-col justify-between selection:bg-[#9fe870] selection:text-[#163300]">
      <div className="w-full max-w-[1720px] 2xl:max-w-[1840px] mx-auto flex-1 flex flex-col justify-between px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 pt-3 sm:pt-4 pb-6 sm:pb-8">
        <Header
          activePage="home"
          onOpenMenu={() => setIsNavOpen(true)}
          onNavigateSection={handleNavigate}
        />

        <div className="w-full flex flex-col justify-center">
          <Hero />
        </div>

        <section className="w-full flex flex-col" aria-label="Направления Jobyte">
          <div className="lg:hidden flex items-center justify-center gap-1.5 p-1 bg-black/[0.04] rounded-full mb-3 w-fit mx-auto border border-black/[0.04]">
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
                  ? "bg-white text-[#163300] shadow-xs"
                  : "text-[#454745] hover:text-[#163300]"
              }`}
            >
              B2B
            </button>
          </div>

          <div className="lg:hidden w-full">
            {activeTab === "vacancies" && (
              <VacancyCard onOpen={() => handleNavigate("/vacancies")} />
            )}
            {activeTab === "mentors" && (
              <MentorsCard onOpen={() => handleNavigate("/mentors")} />
            )}
            {activeTab === "b2b" && (
              <B2BCard onOpen={() => handleNavigate("/recruiters")} />
            )}
          </div>

          <div className="hidden lg:grid grid-cols-3 gap-4 lg:gap-5 xl:gap-6 items-stretch w-full min-h-[340px] xl:min-h-[380px]">
            <VacancyCard onOpen={() => handleNavigate("/vacancies")} />
            <MentorsCard onOpen={() => handleNavigate("/mentors")} />
            <B2BCard onOpen={() => handleNavigate("/recruiters")} />
          </div>
        </section>
      </div>

      <NavigationModal
        isOpen={isNavOpen}
        onClose={() => setIsNavOpen(false)}
        activePage="home"
        onNavigate={handleNavigate}
      />

      <DetailModal
        isOpen={activeModal !== null}
        type={activeModal}
        onClose={() => setActiveModal(null)}
        onNavigate={handleNavigate}
      />
    </div>
  )
}

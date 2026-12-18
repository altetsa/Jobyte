import React, { useState } from "react"
import { Header } from "../../app/components/Header"
import { NavigationModal } from "../../app/components/NavigationModal"

export default function HomeMinimal() {
  const [isNavOpen, setIsNavOpen] = useState(false)

  return (
    <div className="w-full min-h-screen bg-[#f2f5f4] text-[#163300] flex flex-col">
      <div className="w-full max-w-[1720px] 2xl:max-w-[1840px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 pt-3 sm:pt-4">
        <Header
          activePage="home"
          onOpenMenu={() => setIsNavOpen(true)}
          onNavigateSection={(path) => {
            window.location.href = path
          }}
        />
      </div>

      <NavigationModal
        isOpen={isNavOpen}
        onClose={() => setIsNavOpen(false)}
        activePage="home"
        onNavigate={(path) => {
          setIsNavOpen(false)
          window.location.href = path
        }}
      />
    </div>
  )
}

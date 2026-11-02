"use client"

import React, { useState } from "react"

interface VacancyCardProps {
  onSelectVacancy?: (title: string) => void
}

export const VacancyCard: React.FC<VacancyCardProps> = ({ onSelectVacancy }) => {
  const [activeJob, setActiveJob] = useState<string | null>(null)

  const handleJobClick = (title: string) => {
    setActiveJob(title)
    if (onSelectVacancy) {
      onSelectVacancy(title)
    }
  }

  return (
    <div className="bg-white rounded-[16px] p-4 sm:p-5 lg:p-5 xl:p-7 relative overflow-hidden flex flex-col justify-between h-full min-h-0 border border-black/[0.04] shadow-sm hover:shadow-md transition-all duration-300 group">
      {/* Perspective Grid Background */}
      <div className="absolute bottom-0 left-0 right-0 h-[140px] sm:h-[180px] lg:h-[220px] pointer-events-none z-0">
        <img
          src="/assets/26bb3.svg"
          alt=""
          className="w-full h-full object-cover lg:object-contain block opacity-75"
        />
      </div>

      {/* Card Header */}
      <div className="relative z-10 flex items-start justify-between w-full shrink-0">
        <div className="flex flex-col gap-0.5 sm:gap-1">
          <h3 className="font-['Inter:Medium'] font-medium text-[26px] sm:text-[32px] lg:text-[36px] xl:text-[42px] leading-[1.15] text-[#0a0a0a] tracking-tight">
            Вакансии
          </h3>
          <p className="font-['Inter:Regular'] font-normal text-[12px] sm:text-[13px] lg:text-[14px] leading-[18px] text-[#0a0a0a]">
            Которые не постят в общий доступ
          </p>
        </div>

        {/* Arrow Action Button */}
        <button
          type="button"
          onClick={() => handleJobClick("Все вакансии")}
          className="bg-[#f8f7f1] rounded-full size-[36px] sm:size-[42px] lg:size-[38px] xl:size-[40px] flex items-center justify-center shrink-0 hover:bg-[#eeece1] active:scale-95 transition-all duration-200 cursor-pointer shadow-sm group-hover:scale-105"
          aria-label="View vacancies"
        >
          <div className="size-[18px] sm:size-[20px] lg:size-[20px]">
            <img
              src="/assets/911b9.svg"
              alt=""
              className="w-full h-full object-contain block group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </div>
        </button>
      </div>

      {/* Interactive Job Illustration Stack */}
      <div className="relative z-10 flex-1 min-h-0 flex flex-col items-center justify-center gap-3.5 sm:gap-4 lg:gap-2.5 xl:gap-3.5 my-auto">
        {/* 1. Backend Developer Pill */}
        <div className="relative flex items-center justify-center">
          <div
            onClick={() => handleJobClick("Backend Developer")}
            className="bg-[#8465de] text-white px-3 sm:px-4 py-2 sm:py-2.5 lg:py-2.5 xl:py-3 rounded-[6px] flex items-center gap-[6px] rotate-4 relative shadow-[0_4px_12px_rgba(132,101,222,0.25)] cursor-pointer hover:scale-105 hover:rotate-2 transition-transform duration-200 select-none"
          >
            {/* Branch icon */}
            <div className="size-[20px] sm:size-[24px] shrink-0">
              <img
                src="/assets/d10ef.svg"
                alt=""
                className="w-full h-full object-contain block"
              />
            </div>

            {/* Text */}
            <span className="font-['Inter:Bold'] font-bold text-[13px] sm:text-[15px] lg:text-[15px] xl:text-[16px] leading-[20px] sm:leading-[24px] whitespace-nowrap">
              Backend Developer
            </span>

            {/* Floating Top Frameworks Pill (React, Next, Tailwind) */}
            <div className="absolute left-[30px] sm:left-[39px] -top-[28px] sm:-top-[34px] -rotate-8 bg-white border border-[rgba(134,134,133,0.12)] rounded-full p-[4px] sm:p-[6px] flex items-center gap-1 shadow-md pointer-events-none">
              <div className="size-[16px] sm:size-[20px]">
                <img
                  src="/assets/d364b.svg"
                  alt="React"
                  className="w-full h-full object-contain block"
                />
              </div>
              <div className="size-[16px] sm:size-[20px]">
                <img
                  src="/assets/039c5.svg"
                  alt="Next.js"
                  className="w-full h-full object-contain block"
                />
              </div>
              <div className="size-[16px] sm:size-[20px] bg-[#38bdf8] rounded-full flex items-center justify-center p-[2px] sm:p-[3px]">
                <img
                  src="/assets/b394a.svg"
                  alt="Tailwind CSS"
                  className="w-full h-full object-contain block"
                />
              </div>
            </div>

            {/* Floating Right Anger / Speech Bubble */}
            <div className="absolute left-[135px] sm:left-[165px] top-[30px] sm:top-[38px] size-[20px] sm:size-[24px] pointer-events-none">
              <img
                src="/assets/ce9d5.svg"
                alt=""
                className="w-full h-full object-contain block"
              />
            </div>
          </div>
        </div>

        {/* 2. DevOps-инженер Pill */}
        <div className="relative flex items-center justify-center">
          <div
            onClick={() => handleJobClick("DevOps-инженер")}
            className="bg-[#f4f9ff] text-[#163300] px-3 sm:px-4 py-2 sm:py-2.5 lg:py-2.5 xl:py-3 rounded-[6px] flex items-center justify-center -rotate-4 relative shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-black/[0.04] cursor-pointer hover:scale-105 hover:-rotate-2 transition-transform duration-200 select-none"
          >
            <span className="font-['Inter:Bold'] font-bold text-[13px] sm:text-[15px] lg:text-[15px] xl:text-[16px] leading-[20px] sm:leading-[24px] whitespace-nowrap">
              DevOps-инженер
            </span>

            {/* Floating Top-Left Sparkling Heart */}
            <div className="absolute left-[14px] sm:left-[20px] -top-[8px] sm:-top-[9px] size-[18px] sm:size-[24px] pointer-events-none">
              <img
                src="/assets/c8a46.svg"
                alt=""
                className="w-full h-full object-contain block"
              />
            </div>

            {/* Floating Bottom-Right Python Logo */}
            <div className="absolute left-[105px] sm:left-[125px] top-[40px] sm:top-[48px] size-[20px] sm:size-[24px] pointer-events-none">
              <img
                src="/assets/d7a53.svg"
                alt="Python"
                className="w-full h-full object-contain block"
              />
            </div>
          </div>
        </div>

        {/* 3. Product Designer Pill */}
        <div className="relative flex items-center justify-center">
          <div
            onClick={() => handleJobClick("Product Designer")}
            className="bg-[#ffeb69] text-[#163300] px-3 sm:px-4 py-2 sm:py-2.5 lg:py-2.5 xl:py-3 rounded-[6px] flex items-center justify-center rotate-4 relative shadow-[0_4px_12px_rgba(255,235,105,0.4)] cursor-pointer hover:scale-105 hover:rotate-2 transition-transform duration-200 select-none"
          >
            <span className="font-['Inter:Bold'] font-bold text-[13px] sm:text-[15px] lg:text-[15px] xl:text-[16px] leading-[20px] sm:leading-[24px] whitespace-nowrap">
              Product Designer
            </span>

            {/* Floating Bottom-Left Design Tools Badge */}
            <div className="absolute left-[8px] sm:left-[11px] top-[30px] sm:top-[38px] -rotate-6 bg-white border border-[rgba(134,134,133,0.12)] rounded-full p-[4px] sm:p-[6px] flex items-center gap-1 shadow-md pointer-events-none">
              <div className="size-[16px] sm:size-[20px] bg-black rounded-full p-[2px] flex items-center justify-center">
                <img
                  src="/assets/99195.svg"
                  alt="Figma"
                  className="w-full h-full object-contain block"
                />
              </div>
              <div
                className="size-[16px] sm:size-[20px] rounded-full flex items-center justify-center p-[2px]"
                style={{
                  backgroundImage:
                    "linear-gradient(226deg, rgb(0, 82, 204) 7%, rgb(38, 132, 255) 45%)",
                }}
              >
                <img
                  src="/assets/1b56b.svg"
                  alt="Jira"
                  className="w-full h-full object-contain block"
                />
              </div>
              <div className="size-[16px] sm:size-[20px]">
                <img
                  src="/assets/d2f42.svg"
                  alt="Design"
                  className="w-full h-full object-contain block"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 4. "and more..." Link/Button */}
        <button
          type="button"
          onClick={() => handleJobClick("Все вакансии")}
          className="px-3 py-1 rounded-full text-[#163300] font-['Inter:Semi_Bold'] font-semibold text-[11px] sm:text-[12px] leading-[16px] hover:bg-black/5 active:scale-95 transition-all cursor-pointer"
        >
          and more...
        </button>
      </div>
    </div>
  )
}

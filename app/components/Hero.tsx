import React from "react"
import Link from "@/src/lib/next-link"

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full flex flex-col items-center justify-center py-2 sm:py-3 lg:py-3 xl:py-5 shrink-0 overflow-visible">
      {/* Hero Background Grid */}
      <div className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 w-[300px] sm:w-[500px] lg:w-[850px] xl:w-[1054px] h-[220px] sm:h-[340px] lg:h-[480px] xl:h-[580px] pointer-events-none opacity-85 z-0">
        <img
          src="/assets/6eadd.svg"
          alt=""
          className="w-full h-full object-contain block"
        />
      </div>

      {/* Decorative Left Organic Shape (under text, z-0) */}
      <div className="absolute -left-6 sm:left-2 lg:left-[8%] xl:left-[12%] top-2 sm:top-4 lg:top-[30px] w-[90px] sm:w-[140px] lg:w-[200px] xl:w-[240px] pointer-events-none z-0 rotate-15 opacity-75 sm:opacity-90 transition-transform duration-700 hover:rotate-12">
        <img
          src="/assets/dac9c.svg"
          alt=""
          className="w-full h-auto object-contain block"
        />
      </div>

      {/* Main Typography Content */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center gap-1.5 sm:gap-2.5 lg:gap-3 text-center">
        {/* Line 1 (Desktop) / Split on Mobile */}
        <div className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 lg:gap-x-3.5 gap-y-1 sm:gap-y-1.5">
          {/* "Работа." */}
          <h1 className="font-['Inter:Semi_Bold'] font-semibold text-[24px] sm:text-[36px] md:text-[44px] lg:text-[54px] xl:text-[64px] 2xl:text-[74px] leading-[1.15] text-[#163300] tracking-[-0.576px]">
            Работа.
          </h1>

          {/* 3 Company Stickers (VK, X5, T-Bank) */}
          <div className="flex items-center shrink-0">
            {/* VK sticker */}
            <div className="size-[32px] sm:size-[40px] lg:size-[46px] xl:size-[52px] -mr-3 sm:-mr-4 lg:-mr-5 relative z-10 rotate-15 transition-transform hover:scale-110 hover:z-30 cursor-pointer">
              <img
                src="/assets/d9ea9.svg"
                alt="VK"
                className="w-full h-full object-contain block drop-shadow-md"
              />
            </div>

            {/* X5 sticker */}
            <div className="size-[28px] sm:size-[36px] lg:size-[40px] xl:size-[45px] -mr-3 sm:-mr-4 lg:-mr-5 relative z-20 rotate-15 bg-[#5faf2d] border-[2px] lg:border-[2.5px] border-solid border-white rounded-[8px] lg:rounded-[10px] flex items-center justify-center shadow-[4px_4px_12px_0px_rgba(0,0,0,0.1)] transition-transform hover:scale-110 hover:z-30 cursor-pointer">
              <img
                src="/assets/a29dd.svg"
                alt="X5 Group"
                className="w-[16px] sm:w-[20px] lg:w-[24px] h-auto object-contain block"
              />
            </div>

            {/* T-Bank sticker */}
            <div className="size-[32px] sm:size-[40px] lg:size-[46px] xl:size-[52px] relative z-10 rotate-15 transition-transform hover:scale-110 hover:z-30 cursor-pointer">
              <img
                src="/assets/95fd4.svg"
                alt="Т-Банк"
                className="w-full h-full object-contain block drop-shadow-md"
              />
            </div>
          </div>

          {/* "Резюме." */}
          <Link
            href="/resumes"
            className="font-['Inter:Regular'] font-normal text-[24px] sm:text-[36px] md:text-[44px] lg:text-[54px] xl:text-[64px] 2xl:text-[74px] leading-[1.15] text-[#454745] hover:text-[#163300] transition-colors tracking-[-0.576px]"
          >
            Резюме
            <span className="font-['Inter:Semi_Bold'] font-semibold">.</span>
          </Link>

          {/* Peace Sign Icon ✌️ */}
          <div className="size-[20px] sm:size-[26px] lg:size-[32px] xl:size-[38px] relative shrink-0 transition-transform hover:scale-110 cursor-pointer">
            <img
              src="/assets/423c8.svg"
              alt="Peace"
              className="w-full h-full object-contain block"
            />
          </div>

          {/* "Менторы." */}
          <span className="font-['Inter:Semi_Bold'] font-semibold text-[24px] sm:text-[36px] md:text-[44px] lg:text-[54px] xl:text-[64px] 2xl:text-[74px] leading-[1.15] text-[#163300] tracking-[-0.576px]">
            Менторы.
          </span>
        </div>

        {/* Line 2: "Всё для [Target sticker] карьеры (underlined) в IT" */}
        <div className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-2.5 lg:gap-x-3 gap-y-1 sm:gap-y-1.5">
          <span className="font-['Inter:Regular'] font-normal text-[24px] sm:text-[36px] md:text-[44px] lg:text-[54px] xl:text-[64px] 2xl:text-[74px] leading-[1.15] text-[#454745] tracking-[-0.576px]">
            Всё для
          </span>

          {/* Target Sticker (White badge with direct hit icon) */}
          <div className="-rotate-3 size-[30px] sm:size-[38px] lg:size-[44px] xl:size-[50px] bg-white rounded-[8px] lg:rounded-[10px] flex items-center justify-center shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] transition-transform hover:scale-110 hover:rotate-0 cursor-pointer">
            <div className="size-[18px] sm:size-[24px] lg:size-[28px] xl:size-[32px] relative">
              <img
                src="/assets/79203.svg"
                alt="Target"
                className="w-full h-full object-contain block"
              />
            </div>
          </div>

          {/* Underlined "карьеры" */}
          <div className="relative inline-flex flex-col items-center">
            <span className="font-['Inter:Regular'] font-normal text-[24px] sm:text-[36px] md:text-[44px] lg:text-[54px] xl:text-[64px] 2xl:text-[74px] leading-[1.15] text-[#454745] tracking-[-0.576px]">
              карьеры
            </span>
            {/* Green hand-drawn underline */}
            <div className="absolute -bottom-1.5 sm:-bottom-2.5 lg:-bottom-3 left-1/2 -translate-x-1/2 w-[90px] sm:w-[130px] lg:w-[170px] xl:w-[200px] pointer-events-none">
              <img
                src="/assets/054e4.svg"
                alt=""
                className="w-full h-auto object-contain block"
              />
            </div>
          </div>

          {/* "в IT" with tightly anchored 3D balloon arrow on 'T' */}
          <span className="font-['Inter:Semi_Bold'] font-semibold text-[24px] sm:text-[36px] md:text-[44px] lg:text-[54px] xl:text-[64px] 2xl:text-[74px] leading-[1.15] text-[#454745] tracking-[-0.576px] inline-flex items-center">
            <span>в I</span>
            <span className="relative inline-block ml-0.5">
              T
              {/* 3D Chrome Balloon Arrow Cursor: positioned at the very bottom of 'T' with slight overlap */}
              <span className="absolute top-[20%] sm:top-[24%] md:top-[26%] lg:top-[28%] left-[0%] sm:left-[2%] w-[46px] sm:w-[66px] md:w-[82px] lg:w-[98px] xl:w-[114px] pointer-events-none z-20 rotate-[18.04deg] transition-transform duration-500 animate-bounce-subtle block">
                <img
                  src="/assets/62b76.png"
                  alt=""
                  className="w-full h-auto object-contain block drop-shadow-xl"
                />
              </span>
            </span>
          </span>
        </div>
      </div>
    </section>
  )
}

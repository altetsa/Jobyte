import React from "react"

interface B2BCardProps {
  onOpenB2B?: () => void
}

export const B2BCard: React.FC<B2BCardProps> = ({ onOpenB2B }) => {
  return (
    <div
      onClick={onOpenB2B}
      className="bg-[#163300] text-white rounded-[16px] p-4 sm:p-5 lg:p-5 xl:p-7 relative overflow-hidden flex flex-col justify-between h-full min-h-0 shadow-sm hover:shadow-md transition-all duration-300 group border border-emerald-950/20 cursor-pointer"
    >
      {/* Organic Lime Green Background Vector */}
      <div className="absolute -right-24 sm:-right-10 lg:-right-32 -top-32 sm:-top-20 lg:-top-44 w-[360px] sm:w-[500px] lg:w-[680px] pointer-events-none z-0 rotate-15 opacity-90 transition-transform duration-700 group-hover:scale-105">
        <img
          src="/assets/c21be.svg"
          alt=""
          className="w-full h-auto object-contain block"
        />
      </div>

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 mix-blend-overlay opacity-55 pointer-events-none z-0">
        <img
          src="/assets/9ff3d.png"
          alt=""
          className="w-full h-full object-cover block"
        />
      </div>

      {/* Card Header */}
      <div className="relative z-10 flex items-start justify-end w-full shrink-0">
        {/* Arrow Action Button */}
        <button
          type="button"
          onClick={onOpenB2B}
          className="bg-white rounded-full size-[36px] sm:size-[42px] lg:size-[38px] xl:size-[40px] flex items-center justify-center shrink-0 hover:bg-[#f2f5f4] active:scale-95 transition-all duration-200 cursor-pointer shadow-sm group-hover:scale-105"
          aria-label="View B2B solutions"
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

      {/* Center Content: "B2B" typography and description */}
      <div className="relative z-10 flex-1 min-h-0 flex flex-col items-center justify-center gap-2 sm:gap-3 lg:gap-2.5 xl:gap-3.5 my-auto text-center px-2">
        {/* "B2B" Logo Vector + Basketball Emoji */}
        <div className="relative inline-flex flex-col items-start select-none">
          <div className="w-[100px] sm:w-[125px] lg:w-[135px] xl:w-[155px] h-auto relative">
            <img
              src="/assets/7a226.svg"
              alt="B2B"
              className="w-full h-auto object-contain block drop-shadow-md"
            />
          </div>

          {/* Floating Basketball Emoji */}
          <div className="absolute -top-2 sm:-top-2.5 right-2 sm:right-3 size-[16px] sm:size-[20px] -rotate-41 pointer-events-none animate-pulse">
            <img
              src="/assets/e7033.svg"
              alt="🏀"
              className="w-full h-full object-contain block"
            />
          </div>
        </div>

        {/* Description */}
        <p className="font-['Inter:Medium'] font-medium text-[12px] sm:text-[13px] lg:text-[14px] xl:text-[15px] leading-[17px] sm:leading-[20px] lg:leading-[22px] text-white/90 max-w-[350px]">
          Эффективные инструменты для HR-команд. Помогаем находить сотрудников
          без лишней рутины и переплат.
        </p>
      </div>

      {/* Bottom Row: Sparkle Sticker + Fintech Badges */}
      <div className="relative z-10 flex items-end justify-between w-full pt-1 shrink-0">
        {/* Neon Lime Sparkle Sticker */}
        <div className="size-[32px] sm:size-[38px] lg:size-[36px] xl:size-[42px] flex items-center justify-center">
          <div
            onClick={onOpenB2B}
            className="-rotate-16 bg-[#9fe870] rounded-[8px] size-[28px] sm:size-[34px] lg:size-[34px] xl:size-[38px] flex items-center justify-center shadow-md cursor-pointer hover:rotate-0 hover:scale-110 active:scale-95 transition-transform duration-200"
            title="HR Инструменты"
          >
            <div className="size-[14px] sm:size-[18px]">
              <img
                src="/assets/99e41.svg"
                alt=""
                className="w-full h-full object-contain block"
              />
            </div>
          </div>
        </div>

        {/* Overlapping Fintech Partner Badges */}
        <div className="flex items-center">
          {/* VK Pay */}
          <div className="size-[28px] sm:size-[34px] lg:size-[34px] xl:size-[38px] -mr-1 -rotate-8 transition-transform hover:scale-110 hover:z-20 cursor-pointer">
            <img
              src="/assets/27f22.svg"
              alt="VK Pay"
              className="w-full h-full object-contain block drop-shadow-sm"
            />
          </div>

          {/* Sberbank */}
          <div className="size-[28px] sm:size-[34px] lg:size-[34px] xl:size-[38px] -mr-1 rotate-8 transition-transform hover:scale-110 hover:z-20 cursor-pointer">
            <img
              src="/assets/ee68c.svg"
              alt="СберБанк"
              className="w-full h-full object-contain block drop-shadow-sm"
            />
          </div>

          {/* Raiffeisen */}
          <div className="size-[28px] sm:size-[34px] lg:size-[34px] xl:size-[38px] -mr-1 -rotate-3 transition-transform hover:scale-110 hover:z-20 cursor-pointer">
            <img
              src="/assets/2a882.svg"
              alt="Райффайзенбанк"
              className="w-full h-full object-contain block drop-shadow-sm"
            />
          </div>

          {/* Sovcombank */}
          <div className="size-[28px] sm:size-[34px] lg:size-[34px] xl:size-[38px] rotate-10 transition-transform hover:scale-110 hover:z-20 cursor-pointer">
            <img
              src="/assets/4379a.svg"
              alt="Совкомбанк"
              className="w-full h-full object-contain block drop-shadow-sm"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

import React from "react"

interface Mentor {
  id: string
  name: string
  bio: string
  rating: string
  avatar: string
  ratingBg: string
  ratingTextColor: string
  starIcon: string
  cardBg: string
  border?: string
  rotation: string
  floatingIcon: string
  floatingPos: string
}

const mentors: Mentor[] = [
  {
    id: "karpova",
    name: "Карпова Елена",
    bio: "Помогла более 150 кандидатам успешно пройти интервью в FAANG",
    rating: "5/5",
    avatar: "/assets/406bd.png",
    ratingBg: "bg-white",
    ratingTextColor: "text-[#163300]",
    starIcon: "/assets/0e010.svg",
    cardBg: "bg-[#f8f7f1]",
    rotation: "-rotate-2 lg:-rotate-4",
    floatingIcon: "/assets/1d531.svg",
    floatingPos: "left-[64%] -top-[12px]",
  },
  {
    id: "lidina",
    name: "Лидина Мария",
    bio: "Автор методик по подготовке к сложным собеседованиям.",
    rating: "5/5",
    avatar: "/assets/da9a7.png",
    ratingBg: "bg-[#8465de]",
    ratingTextColor: "text-white",
    starIcon: "/assets/b83ee.svg",
    cardBg: "bg-white",
    border: "border border-[rgba(134,134,133,0.12)]",
    rotation: "rotate-2 lg:rotate-4",
    floatingIcon: "/assets/717c5.svg",
    floatingPos: "left-[68%] -top-[10px]",
  },
  {
    id: "ivanov",
    name: "Иванов Артем",
    bio: "Помогает кандидатам поднять сумму оффера на 30–50%.",
    rating: "5/5",
    avatar: "/assets/5eee9.png",
    ratingBg: "bg-[#163300]",
    ratingTextColor: "text-white",
    starIcon: "/assets/280ca.svg",
    cardBg: "bg-[#f2f5f4]",
    rotation: "-rotate-2 lg:-rotate-4",
    floatingIcon: "/assets/7afce.svg",
    floatingPos: "left-[81px] -top-[12px]",
  },
]

interface MentorsCardProps {
  onSelectMentor?: (mentorName: string) => void
}

export const MentorsCard: React.FC<MentorsCardProps> = ({ onSelectMentor }) => {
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
            Менторы
          </h3>
          <p className="font-['Inter:Regular'] font-normal text-[12px] sm:text-[13px] lg:text-[14px] leading-[18px] text-[#0a0a0a]">
            Проведут от первого созвона до оффера
          </p>
        </div>

        {/* Arrow Action Button */}
        <button
          type="button"
          onClick={() => onSelectMentor?.("Все менторы")}
          className="bg-[#f8f7f1] rounded-full size-[36px] sm:size-[42px] lg:size-[38px] xl:size-[40px] flex items-center justify-center shrink-0 hover:bg-[#eeece1] active:scale-95 transition-all duration-200 cursor-pointer shadow-sm group-hover:scale-105"
          aria-label="View mentors"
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

      {/* Mentor Cards Stack */}
      <div className="relative z-10 flex-1 min-h-0 flex flex-col items-center justify-center gap-2 sm:gap-2.5 lg:gap-1.5 xl:gap-2.5 my-auto w-full">
        {mentors.map((mentor) => (
          <div
            key={mentor.id}
            onClick={() => onSelectMentor?.(mentor.name)}
            className={`w-full max-w-[345px] sm:max-w-[350px] ${mentor.cardBg} ${mentor.border || ""} ${mentor.rotation} rounded-[6px] p-2 sm:p-2.5 lg:p-2 xl:p-2.5 flex gap-2.5 sm:gap-3 items-center relative shadow-[0_2px_8px_rgba(0,0,0,0.04)] cursor-pointer hover:rotate-0 hover:scale-[1.03] hover:shadow-md transition-all duration-200 select-none`}
          >
            {/* Mentor Avatar */}
            <div className="size-[46px] sm:size-[54px] lg:size-[50px] xl:size-[58px] rounded-full overflow-hidden shrink-0 border border-black/5 bg-gray-100">
              <img
                src={mentor.avatar}
                alt={mentor.name}
                className="w-full h-full object-cover block"
              />
            </div>

            {/* Mentor Info */}
            <div className="flex-1 flex flex-col gap-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-['Inter:Bold'] font-bold text-[13px] sm:text-[15px] lg:text-[14px] xl:text-[16px] leading-[20px] text-[#163300] truncate">
                  {mentor.name}
                </span>

                {/* Rating Badge */}
                <div
                  className={`${mentor.ratingBg} ${mentor.ratingTextColor} px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full flex items-center gap-1 shrink-0 shadow-xs`}
                >
                  <div className="size-[10px] sm:size-[12px] shrink-0">
                    <img
                      src={mentor.starIcon}
                      alt=""
                      className="w-full h-full object-contain block"
                    />
                  </div>
                  <span className="font-['Inter:Semi_Bold'] font-semibold text-[10px] sm:text-[11px] leading-[14px]">
                    {mentor.rating}
                  </span>
                </div>
              </div>

              <p className="font-['Inter:Regular'] font-normal text-[10px] sm:text-[11px] lg:text-[11px] xl:text-[12px] leading-[14px] sm:leading-[15px] text-[#868685] line-clamp-2">
                {mentor.bio}
              </p>
            </div>

            {/* Floating Sticker Emoji */}
            <div
              className={`absolute ${mentor.floatingPos} size-[18px] sm:size-[22px] pointer-events-none transition-transform group-hover:scale-110`}
            >
              <img
                src={mentor.floatingIcon}
                alt=""
                className="w-full h-full object-contain block drop-shadow-sm"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

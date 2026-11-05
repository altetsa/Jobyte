"use client"

import React, { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { TelegramChannel } from "./channelsData"
import { Check, Send, Sparkles, X, MessageSquare, ExternalLink, Zap } from "lucide-react"

interface PlacementModalProps {
  isOpen: boolean
  onClose: () => void
  channel: TelegramChannel | null
  placementType?: "digest" | "post" | "package"
}

export const PlacementModal: React.FC<PlacementModalProps> = ({
  isOpen,
  onClose,
  channel,
  placementType = "post",
}) => {
  const [selectedFormat, setSelectedFormat] = useState<"digest" | "post" | "vip">(
    placementType === "digest" ? "digest" : placementType === "package" ? "vip" : "post"
  )
  const [company, setCompany] = useState("")
  const [telegram, setTelegram] = useState("")
  const [vacancyUrl, setVacancyUrl] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      onClose()
    }, 2500)
  }

  const tgMessage = encodeURIComponent(
    `Здравствуйте! Хочу разместить вакансию в канале ${channel?.name || "Jobyte"} (${selectedFormat === "digest" ? "Дайджест" : selectedFormat === "vip" ? "VIP пакет" : "Отдельный пост"}). Компания: ${company || "Не указана"}`
  )

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg bg-white rounded-3xl p-6 sm:p-8 border border-black/10 shadow-2xl overflow-hidden">
        <DialogHeader className="space-y-2 text-left">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#9fe870]" />
            <span className="text-xs uppercase tracking-wider font-bold text-[#868685]">
              B2B Размещение вакансий
            </span>
          </div>
          <DialogTitle className="text-2xl font-bold tracking-tight text-[#163300]">
            {channel ? channel.name : "Размещение в сетке Jobyte"}
          </DialogTitle>
          <DialogDescription className="text-sm text-[#454745]">
            Прямой выход на целевую аудиторию специалистов IT и Digital.
          </DialogDescription>
        </DialogHeader>

        {isSubmitted ? (
          <div className="py-10 flex flex-col items-center justify-center text-center gap-3">
            <div className="size-14 rounded-full bg-[#9fe870]/20 text-[#163300] flex items-center justify-center">
              <Check className="size-7" />
            </div>
            <h4 className="text-xl font-bold text-[#163300]">Заявка принята!</h4>
            <p className="text-sm text-[#868685] max-w-xs">
              Менеджер свяжется с вами в Telegram в течение 15 минут для согласования слота и текста публикации.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
            {/* Format Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#163300]">Формат размещения</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedFormat("digest")}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    selectedFormat === "digest"
                      ? "border-[#163300] bg-[#163300]/5 text-[#163300]"
                      : "border-black/10 bg-white hover:bg-black/[0.02] text-[#454745]"
                  }`}
                >
                  <div className="text-xs font-medium">Дайджест</div>
                  <div className="text-base font-bold text-[#163300] mt-0.5">
                    {channel?.digestPrice || "от 2 500 ₽"}
                  </div>
                  <div className="text-[11px] text-[#868685] mt-1">В подборке недели</div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedFormat("post")}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    selectedFormat === "post"
                      ? "border-[#163300] bg-[#163300]/5 text-[#163300]"
                      : "border-black/10 bg-white hover:bg-black/[0.02] text-[#454745]"
                  }`}
                >
                  <div className="text-xs font-medium">Отдельный пост</div>
                  <div className="text-base font-bold text-[#163300] mt-0.5">
                    {channel?.postPrice || "от 5 500 ₽"}
                  </div>
                  <div className="text-[11px] text-[#868685] mt-1">Индивидуальный закреп</div>
                </button>
              </div>
            </div>

            {/* Inputs */}
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs font-bold text-[#163300] block mb-1">Компания</label>
                <Input
                  required
                  placeholder="Название компании или стартапа"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="rounded-xl border-black/10 h-11 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#163300] block mb-1">Ваш Telegram (@username)</label>
                <Input
                  required
                  placeholder="@username для связи"
                  value={telegram}
                  onChange={(e) => setTelegram(e.target.value)}
                  className="rounded-xl border-black/10 h-11 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#163300] block mb-1">Ссылка на вакансию (опционально)</label>
                <Input
                  placeholder="https://jobyte.ru/... или ссылка на сайт"
                  value={vacancyUrl}
                  onChange={(e) => setVacancyUrl(e.target.value)}
                  className="rounded-xl border-black/10 h-11 text-sm"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-2">
              <Button
                type="submit"
                variant="primary"
                className="w-full sm:flex-1 h-12 rounded-xl bg-[#163300] text-white hover:bg-[#204403] font-semibold text-sm"
              >
                Отправить заявку
              </Button>

              <a
                href={`https://t.me/jobyte_hr?text=${tgMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto h-12 px-4 rounded-xl border border-black/10 hover:bg-black/5 text-[#163300] font-semibold text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Send className="size-4 text-[#163300]" />
                <span>Написать сразу в TG</span>
              </a>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

"use client"

import React, { useState } from "react"

interface CompanyLogoProps {
  company: string
  logoUrl?: string
  className?: string
  alt?: string
}

export function getCompanyLogoUrl(company: string, logoUrl?: string): string {
  const n = (company || "").toLowerCase().trim()

  if (n.includes("альфа") || n.includes("alfa")) return "/assets/logos/alfa.svg"
  if (n.includes("яндекс") || n.includes("yandex")) return "/assets/logos/yandex.svg"
  if (n.includes("т-банк") || n.includes("тинькофф") || n.includes("tbank") || n.includes("t-bank") || n.includes("tinkoff")) return "/assets/logos/tbank.svg"
  if (n.includes("ozon") || n.includes("озон")) return "/assets/logos/ozon.svg"
  if (n.includes("vk") || n.includes("вконтакте") || n.includes("вк")) return "/assets/logos/vk.svg"
  if (n.includes("сбермаркет") || n.includes("купер")) return "/assets/logos/kuper.svg"
  if (n.includes("сбер") || n.includes("sber")) return "/assets/logos/sber.svg"
  if (n.includes("aviasales") || n.includes("авиасейлс")) return "/assets/logos/aviasales.svg"
  if (n.includes("dodo") || n.includes("додо")) return "/assets/logos/dodo.svg"
  if (n.includes("авито") || n.includes("avito")) return "/assets/logos/avito.svg"
  if (n.includes("точка")) return "/assets/logos/tochka.svg"
  if (n.includes("positive") || n.includes("позитив")) return "/assets/logos/positive_clean.svg"
  if (n.includes("kaspi") || n.includes("каспи")) return "/assets/logos/kaspi_clean.png"
  if (n.includes("indrive") || n.includes("индрайв")) return "/assets/logos/indrive_clean.svg"
  if (n.includes("jetbrains")) return "/assets/logos/jetbrains_clean.svg"
  if (n.includes("playrix")) return "/assets/logos/playrix_clean.svg"
  if (n.includes("selectel") || n.includes("селектел")) return "/assets/logos/selectel_clean.svg"
  if (n.includes("ibs")) return "/assets/logos/ibs.svg"
  if (n.includes("wargaming")) return "/assets/logos/wargaming_clean.svg"
  if (n.includes("whale")) return "/assets/logos/whale.svg"
  if (n.includes("втб") || n.includes("vtb")) return "/assets/logos/vtb.svg"
  if (n.includes("промсвязьбанк") || n.includes("псб") || n.includes("psb") || n.includes("psbank")) return "/assets/logos/psbank.svg"
  if (n.includes("wildberries") || n.includes("wb") || n.includes("вайлдберриз")) return "/assets/logos/wb.svg"
  if (n.includes("открытие")) return "/assets/logos/open.svg"
  if (n.includes("бкс") || n.includes("bcs")) return "/assets/logos/bcs.svg"
  if (n.includes("совкомбанк")) return "/assets/logos/sovcombank.svg"
  if (n.includes("газпромбанк") || n.includes("газпром")) return "/assets/logos/gazprom.svg"
  if (n.includes("мтс") || n.includes("mts")) return "/assets/logos/mts.svg"
  if (n.includes("райффайзен") || n.includes("raiffeisen")) return "/assets/logos/raiffeisen.svg"
  if (n.includes("hh") || n.includes("headhunter")) return "/assets/logos/hh.svg"
  if (n.includes("атб") || n.includes("atb")) return "/assets/logos/atb.svg"
  if (n.includes("итуруп")) return "/assets/logos/iturup.svg"

  if (logoUrl && !logoUrl.includes("unsplash.com") && !logoUrl.startsWith("/assets/d3815")) {
    return logoUrl
  }

  return ""
}

export function CompanyLogo({
  company,
  logoUrl,
  className = "size-full",
  alt,
}: CompanyLogoProps) {
  const [hasError, setHasError] = useState(false)
  const resolvedUrl = getCompanyLogoUrl(company, logoUrl)

  if (resolvedUrl && !hasError) {
    return (
      <img
        src={resolvedUrl}
        alt={alt || company}
        className={`size-full object-cover block select-none ${className}`}
        loading="eager"
        onError={() => setHasError(true)}
      />
    )
  }

  // Fallback: Meta Astryx forest green square with company initials
  const initials = (company || "JB")
    .split(/[\s-]+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("")

  return (
    <svg viewBox="0 0 40 40" className={className} aria-label={company}>
      <rect width="40" height="40" fill="#163300" />
      <text
        x="50%"
        y="54%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#9FE870"
        fontFamily="Inter, -apple-system, sans-serif"
        fontWeight="700"
        fontSize="15"
      >
        {initials || "JB"}
      </text>
    </svg>
  )
}

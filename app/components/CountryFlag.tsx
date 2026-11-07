"use client"

import React, { useState } from "react"
import { Globe } from "lucide-react"

interface CountryFlagProps {
  code: string
  fallbackEmoji?: string
  className?: string
}

export function CountryFlag({ code, fallbackEmoji, className = "size-5" }: CountryFlagProps) {
  const [hasError, setHasError] = useState(false)
  const lowerCode = code.toLowerCase()

  if (code === "WW") {
    return (
      <span className={`inline-flex items-center justify-center text-base shrink-0 ${className}`} aria-hidden="true">
        🌍
      </span>
    )
  }

  if (hasError) {
    return fallbackEmoji ? (
      <span className={`inline-flex items-center justify-center text-base shrink-0 ${className}`} aria-hidden="true">
        {fallbackEmoji}
      </span>
    ) : (
      <Globe className={`text-[#868685] shrink-0 ${className}`} />
    )
  }

  return (
    <img
      src={`https://flagcdn.com/w40/${lowerCode}.png`}
      srcSet={`https://flagcdn.com/w80/${lowerCode}.png 2x`}
      width={20}
      height={15}
      alt=""
      onError={() => setHasError(true)}
      className={`inline-block object-cover rounded-xs shrink-0 shadow-2xs border border-black/10 ${className}`}
      loading="lazy"
    />
  )
}

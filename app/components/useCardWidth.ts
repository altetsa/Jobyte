"use client"

import { useState, useCallback, useEffect, useRef } from "react"

/**
 * useCardWidth Hook
 * Dynamically measures the exact rendered width of catalog cards in CSS grid
 * so that the standalone sort dropdown width precisely matches the rightmost card column
 * on all screen sizes, aligning both left and right boundary lines 1:1.
 */
export function useCardWidth() {
  const [cardWidth, setCardWidth] = useState<number | null>(null)
  const [isDesktop, setIsDesktop] = useState(false)

  const cardNodeRef = useRef<HTMLElement | null>(null)
  const gridNodeRef = useRef<HTMLElement | null>(null)

  const calculateWidth = useCallback(() => {
    // 1. Direct card measurement (highest fidelity, sub-pixel accurate)
    if (cardNodeRef.current) {
      const rect = cardNodeRef.current.getBoundingClientRect()
      if (rect.width > 0) {
        setCardWidth(rect.width)
        return
      }
    }

    // 2. Fallback grid computation if no cards match active filters
    if (gridNodeRef.current) {
      const gridRect = gridNodeRef.current.getBoundingClientRect()
      const gridWidth = gridRect.width
      if (gridWidth > 0) {
        const winWidth = typeof window !== "undefined" ? window.innerWidth : 1440
        const cols = winWidth >= 1280 ? 4 : winWidth >= 1024 ? 3 : winWidth >= 640 ? 2 : 1
        const gap = winWidth >= 640 ? 20 : 16
        const computed = (gridWidth - (cols - 1) * gap) / cols
        if (computed > 0) {
          setCardWidth(computed)
        }
      }
    }
  }, [])

  // Callback ref for the first card in the grid
  const cardRef = useCallback(
    (node: HTMLElement | null) => {
      cardNodeRef.current = node
      if (node) {
        calculateWidth()
      }
    },
    [calculateWidth]
  )

  // Callback ref for the grid container (fallback)
  const gridRef = useCallback(
    (node: HTMLElement | null) => {
      gridNodeRef.current = node
      if (node) {
        calculateWidth()
      }
    },
    [calculateWidth]
  )

  // Track desktop breakpoint (sm: >= 640px)
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 640px)")
    setIsDesktop(mql.matches)

    const handler = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches)
      calculateWidth()
    }

    mql.addEventListener("change", handler)
    return () => mql.removeEventListener("change", handler)
  }, [calculateWidth])

  // Setup ResizeObserver on both card and grid
  useEffect(() => {
    let animationFrameId: number

    const handleResize = () => {
      cancelAnimationFrame(animationFrameId)
      animationFrameId = requestAnimationFrame(() => {
        calculateWidth()
      })
    }

    const ro = new ResizeObserver(() => {
      handleResize()
    })

    if (cardNodeRef.current) {
      ro.observe(cardNodeRef.current)
    }
    if (gridNodeRef.current) {
      ro.observe(gridNodeRef.current)
    }

    window.addEventListener("resize", handleResize)
    handleResize()

    return () => {
      cancelAnimationFrame(animationFrameId)
      ro.disconnect()
      window.removeEventListener("resize", handleResize)
    }
  }, [calculateWidth])

  return {
    cardRef,
    gridRef,
    cardWidth,
    isDesktop,
    cardWidthStyle: isDesktop && cardWidth ? { width: `${cardWidth}px` } : undefined,
  }
}

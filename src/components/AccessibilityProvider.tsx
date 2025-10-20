'use client'

import { useEffect } from 'react'
import { axeAccessibilityReporter } from '@/utils/axeAccessibilityReporter'

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Aguarda um tick para garantir que está no cliente
    const timer = setTimeout(() => {
      axeAccessibilityReporter()
    }, 100)

    return () => clearTimeout(timer)
  }, [])

  return <>{children}</>
}


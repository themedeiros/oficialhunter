'use client'

import { useState, useEffect } from 'react'
import DesktopPage from './DesktopPage'
import MobilePage from './MobilePage'

export default function ResponsivePage() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null)

  useEffect(() => {
    const checkWidth = () => setIsMobile(window.innerWidth <= 1024)
    checkWidth()
    window.addEventListener('resize', checkWidth)
    return () => window.removeEventListener('resize', checkWidth)
  }, [])

  if (isMobile === null) return null // evita piscada errada

  return isMobile ? <MobilePage /> : <DesktopPage />
}

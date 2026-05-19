'use client'

import { ReactNode } from 'react'

interface PageFadeProps {
  children: ReactNode
  pageKey: string
  className?: string
}

export default function PageFade({ children, pageKey, className = '' }: PageFadeProps) {
  return (
    <div key={pageKey} className={`animate-fade-in h-full ${className}`}>
      {children}
    </div>
  )
}

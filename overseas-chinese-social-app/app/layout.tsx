import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ 
  subsets: ["latin"],
  variable: '--font-geist'
});

export const metadata: Metadata = {
  title: '搭子GO - 海外华人社交平台',
  description: '找搭子，一起吃喝玩乐！海外华人专属社交平台',
}

export const viewport: Viewport = {
  themeColor: '#FF6B6B',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" className="bg-background">
      <body className={`${geist.variable} font-sans antialiased min-h-screen bg-gradient-to-br from-slate-50 via-background to-slate-100 lg:flex lg:items-center lg:justify-center`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

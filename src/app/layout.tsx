import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import '../styles/globals.css'
import { ThemeProvider } from '@/providers/ThemeProvider'
import { PortfolioCmsProvider } from '@/context/PortfolioCmsContext'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700', '800'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Rohit Kumar Soni — ERPNext, Android & Full-Stack Developer',
  description:
    'Portfolio of Rohit Kumar Soni (Rohit Kumar Thongar). Building ERPNext & Frappe systems, native Android & Flutter apps, and full-stack web applications.',
  keywords: [
    'Rohit Kumar Soni',
    'Rohit Kumar Thongar',
    'ERPNext',
    'Frappe',
    'Android',
    'Kotlin',
    'Flutter',
    'Next.js',
    'Full-Stack Developer',
  ],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F7F3EC',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans bg-cream text-ink selection:bg-terracotta/20 selection:text-ink">
        <ThemeProvider>
          <PortfolioCmsProvider>{children}</PortfolioCmsProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

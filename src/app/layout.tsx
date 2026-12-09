import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import '../styles/globals.css'
import { ThemeProvider } from '@/providers/ThemeProvider'
import { PortfolioCmsProvider } from '@/context/PortfolioCmsContext'
import { getSiteUrl } from '@/lib/siteUrl'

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

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Rohit Kumar Soni (Rohit Kumar Thongar) — ERPNext, Android & Full-Stack Developer',
    template: '%s | Rohit Kumar Soni',
  },
  description:
    'Official portfolio of Rohit Kumar Soni (Rohit Kumar Thongar). ERPNext & Frappe v16 Techno-Functional Developer, Kotlin Android & Flutter app builder, Next.js engineer, and freelance consultant based in Jaipur, India.',
  keywords: [
    'Rohit Kumar Soni',
    'Rohit Kumar Thongar',
    'Rohit Soni',
    'Rohitkumarthongar',
    'ERPNext Developer India',
    'Frappe v16 Developer',
    'Freelance ERPNext Consultant',
    'Kotlin Jetpack Compose Developer',
    'Flutter Developer Jaipur',
    'Next.js Full-Stack Developer',
    'WhatsApp Cloud API Frappe',
    'TallyPrime ERPNext Integration',
    'Hybrowlabs Technologies',
  ],
  authors: [{ name: 'Rohit Kumar Soni', url: 'https://github.com/Rohitkumarthongar' }],
  creator: 'Rohit Kumar Soni',
  publisher: 'Rohit Kumar Soni',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Rohit Kumar Soni — Portfolio',
    title: 'Rohit Kumar Soni — ERPNext, Android & Full-Stack Developer',
    description:
      'ERPNext & Frappe v16 systems, native Kotlin & Flutter apps, Next.js portals, and freelance consulting by Rohit Kumar Soni.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rohit Kumar Soni — ERPNext, Android & Full-Stack Developer',
    description:
      'Explore AgencyOS, SchoolOS, GymOS, Suvarnika Android, UPI Manager, Frapkeys & WhatsApp for Frappe by Rohit Kumar Soni.',
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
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

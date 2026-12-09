import type { Metadata } from 'next'
import ResumeSheet from '@/components/portfolio/ResumeSheet'

export const metadata: Metadata = {
  title: 'Resume — ERPNext, Android & Full-Stack Developer',
  description:
    'Printable editorial resume of Rohit Kumar Soni (Rohit Kumar Thongar): ERPNext & Frappe v16, Kotlin Jetpack Compose, Flutter, Next.js, and enterprise integrations.',
  alternates: {
    canonical: '/resume',
  },
  openGraph: {
    title: 'Resume — Rohit Kumar Soni',
    description:
      'ERPNext / Frappe v16, Kotlin Android, Flutter & Next.js systems built by Rohit Kumar Soni.',
    url: '/resume',
    type: 'profile',
  },
}

export default function ResumePage() {
  return <ResumeSheet />
}

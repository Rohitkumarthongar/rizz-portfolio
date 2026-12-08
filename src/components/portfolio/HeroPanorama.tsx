'use client'

import { motion } from 'framer-motion'
import IsometricCityPanorama from './IsometricCityPanorama'
import { usePortfolioCms } from '@/context/PortfolioCmsContext'

export default function HeroPanorama() {
  const {
    data: { profile },
  } = usePortfolioCms()

  return (
    <section className="relative pt-6 sm:pt-10 overflow-hidden bg-cream">
      <div className="editorial-container relative z-20 text-center">
        {/* Subtle Identity Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream-soft border border-cream-border text-xs font-medium text-ink-muted mb-5 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>
            {profile.fullName} · {profile.company} ·{' '}
            <strong className="font-semibold text-terracotta">Open for Freelance</strong>
          </span>
        </motion.div>

        {/* Main Display Headline matching Hirerizz hero scale */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="text-4xl sm:text-6xl md:text-[68px] font-extrabold tracking-tight text-ink leading-[1.05] max-w-4xl mx-auto"
        >
          Build systems that fit your business, with{' '}
          <span className="inline-flex items-baseline">
            <span>roh</span>
            <span className="relative inline-block">
              i
              <span className="absolute -top-0.5 sm:top-0.5 left-1/2 -translate-x-1/2 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-terracotta" />
            </span>
            <span>t</span>
            <span className="text-terracotta">.</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-4 text-sm sm:text-base md:text-lg text-ink-muted max-w-2xl mx-auto font-medium"
        >
          {profile.heroSubline}
        </motion.p>
      </div>

      {/* Isometric City Panorama with Top Mist & Centered "Scroll down" Mouse Pill */}
      <div className="relative mt-2 sm:mt-4">
        <IsometricCityPanorama variant="hero" />

        {/* Centered Scroll Down Pill */}
        <motion.a
          href="#ecosystem-strip"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="absolute left-1/2 -translate-x-1/2 top-4 sm:top-8 z-30 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-cream-soft/95 backdrop-blur border border-cream-border shadow-md text-xs font-semibold text-ink hover:border-terracotta/50 transition-colors"
        >
          <span className="w-4 h-6 rounded-full border-2 border-ink-muted/70 flex items-start justify-center p-0.5">
            <motion.span
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-1.5 rounded-full bg-terracotta"
            />
          </span>
          <span>Scroll down</span>
        </motion.a>
      </div>
    </section>
  )
}

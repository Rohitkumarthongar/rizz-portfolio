'use client'

import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import IsometricCityPanorama from './IsometricCityPanorama'

export default function InteractiveCityCta() {
  return (
    <section id="ecosystem-map" className="py-20 sm:py-28 bg-cream">
      <div className="editorial-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-terracotta font-semibold mb-3">
            Interactive Tech Map · Click a pin
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
            Fewer bottlenecks. Better systems.
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-3">
            Explore live builds across ERPNext, native Kotlin, offline ledgers, and WhatsApp integrations—or reach out to start yours.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <a href="#contact" className="btn-terracotta text-sm px-6 py-3">
              <span>Start a project</span>
              <FiArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        <IsometricCityPanorama variant="interactive" />
      </div>
    </section>
  )
}

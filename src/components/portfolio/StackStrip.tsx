'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { usePortfolioCms } from '@/context/PortfolioCmsContext'
import { safeReadJson } from '@/lib/safeJson'

export default function StackStrip() {
  const {
    data: { stack },
  } = usePortfolioCms()
  const [repoCount, setRepoCount] = useState(80)

  useEffect(() => {
    fetch('/api/github')
      .then((res) => safeReadJson<{ publicRepos?: number }>(res))
      .then((data) => {
        if (typeof data?.publicRepos === 'number' && data.publicRepos > 0) {
          setRepoCount(data.publicRepos)
        }
      })
      .catch(() => {})
  }, [])

  return (
    <section id="ecosystem-strip" className="py-16 sm:py-20 bg-cream border-t border-cream-border/60">
      <div className="editorial-container text-center">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-ink max-w-2xl mx-auto"
        >
          {repoCount}+ public repositories. One engineering stack, built to connect.
        </motion.h2>
        <p className="text-sm sm:text-base text-ink-muted mt-3 max-w-xl mx-auto">
          From multi-tenant ERPNext v16 backends to offline-first Android apps and AI document pipelines.
        </p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3"
        >
          {stack.map((item, idx) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.025 }}
              whileHover={{ y: -3 }}
              className="px-3.5 py-3 rounded-2xl bg-cream-soft border border-cream-border text-xs sm:text-sm font-semibold text-ink shadow-sm hover:border-terracotta/50 transition-all"
            >
              {item}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

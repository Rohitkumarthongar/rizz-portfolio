'use client'

import { motion } from 'framer-motion'
import { FiCheck, FiArrowRight, FiBriefcase } from 'react-icons/fi'
import { usePortfolioCms } from '@/context/PortfolioCmsContext'

export default function FreelanceEngagement() {
  const {
    data: { freelancePackages },
  } = usePortfolioCms()

  return (
    <section id="freelance" className="py-20 sm:py-24 bg-cream border-t border-cream-border/70">
      <div className="editorial-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terracotta-soft text-terracotta text-xs font-semibold mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Freelance &amp; Consulting · Worldwide Remote</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
              Hire me for focused freelance builds.
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-3 max-w-2xl">
              Available for project-based ERPNext implementations, custom integrations, and mobile companion apps—shipped cleanly with full code ownership.
            </p>
          </div>

          <a
            href="#contact"
            className="btn-espresso text-xs sm:text-sm self-start lg:self-auto"
          >
            <FiBriefcase className="w-4 h-4 text-terracotta" />
            <span>Book a discovery call</span>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {freelancePackages.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="editorial-card flex flex-col justify-between group hover:border-terracotta/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-cream border border-cream-border text-[11px] font-mono font-semibold text-ink">
                    {pkg.badge}
                  </span>
                  <span className="text-xs font-semibold text-terracotta">
                    {pkg.cadence}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-ink group-hover:text-terracotta transition-colors">
                  {pkg.title}
                </h3>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                  {pkg.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {pkg.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-terracotta-soft text-terracotta flex items-center justify-center flex-shrink-0">
                        <FiCheck className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-cream-border flex items-center justify-between gap-3">
                <span className="text-[11px] text-ink-muted line-clamp-1">
                  {pkg.idealFor}
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-xs font-bold text-terracotta hover:underline flex-shrink-0"
                >
                  <span>Inquire</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

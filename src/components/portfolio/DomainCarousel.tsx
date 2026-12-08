'use client'

import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiBarChart2,
  FiTarget,
  FiFileText,
  FiZap,
  FiShield,
  FiSmartphone,
  FiMapPin,
  FiLayers,
  FiX,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiRotateCw,
} from 'react-icons/fi'
import {
  DOMAIN_PROJECTS,
  DOMAIN_TABS,
  type DomainId,
  type DomainProject,
} from '@/data/rohitPortfolio'

function BadgeIcon({ name }: { name: string }) {
  switch (name) {
    case 'chart':
      return <FiBarChart2 className="w-4 h-4" />
    case 'target':
      return <FiTarget className="w-4 h-4" />
    case 'doc':
      return <FiFileText className="w-4 h-4" />
    case 'shield':
      return <FiShield className="w-4 h-4" />
    case 'mobile':
      return <FiSmartphone className="w-4 h-4" />
    case 'map':
      return <FiMapPin className="w-4 h-4" />
    case 'layers':
      return <FiLayers className="w-4 h-4" />
    default:
      return <FiZap className="w-4 h-4" />
  }
}

function FlipProjectCard({
  project,
  isFlipped,
  onToggleFlip,
}: {
  project: DomainProject
  isFlipped: boolean
  onToggleFlip: () => void
}) {
  return (
    <div className="relative flex-shrink-0 w-[290px] sm:w-[320px] h-[420px] perspective-1200 mx-2">
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        className="relative w-full h-full preserve-3d cursor-pointer"
        onClick={onToggleFlip}
      >
        {/* FRONT FACE (Dark Espresso Portrait Card + Overlapping Floating Badges) */}
        <div
          className={`absolute inset-0 backface-hidden rounded-[28px] bg-gradient-to-b ${project.accentBg} border border-espresso-border p-6 flex flex-col justify-between shadow-2xl overflow-visible group`}
        >
          {/* Two Overlapping Floating Badge Icons (Cream + Terracotta) */}
          <div
            className="absolute -left-3 top-14 w-10 h-10 rounded-xl bg-cream text-ink flex items-center justify-center shadow-lg border border-cream-border group-hover:-translate-y-1 transition-transform duration-300"
            aria-hidden="true"
          >
            <BadgeIcon name={project.badgeIcons[0]} />
          </div>
          <div
            className="absolute -right-3 bottom-24 w-10 h-10 rounded-xl bg-terracotta text-white flex items-center justify-center shadow-lg group-hover:translate-y-1 transition-transform duration-300"
            aria-hidden="true"
          >
            <BadgeIcon name={project.badgeIcons[1]} />
          </div>

          {/* Card Top Tag & Flip Hint */}
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-white/10 text-cream/90 text-[11px] font-mono font-semibold border border-white/10">
              {project.tag}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-cream/60 group-hover:text-cream transition-colors">
              <FiRotateCw className="w-3 h-3" />
              <span>Flip</span>
            </span>
          </div>

          {/* Abstract Architectural Wireframe Graphic inside portrait card */}
          <div className="my-4 rounded-2xl bg-black/20 border border-white/10 p-4 relative overflow-hidden">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-2 h-2 rounded-full bg-terracotta" />
              <span className="w-2 h-2 rounded-full bg-cream/40" />
              <span className="w-2 h-2 rounded-full bg-cream/20" />
              <span className="ml-auto text-[10px] font-mono text-cream/50">
                {project.commonTools[0]}
              </span>
            </div>
            <div className="space-y-2">
              <div className="h-2.5 w-3/4 rounded-full bg-cream/20" />
              <div className="h-2.5 w-1/2 rounded-full bg-terracotta/50" />
              <div className="grid grid-cols-3 gap-2 pt-2">
                {project.commonTools.slice(0, 3).map((tool) => (
                  <div
                    key={tool}
                    className="rounded-lg bg-white/5 border border-white/10 py-1.5 px-1 text-center text-[10px] font-mono text-cream/80 truncate"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card Title & Summary */}
          <div>
            <p className="text-xs font-medium text-terracotta uppercase tracking-wider">
              {project.subtitle}
            </p>
            <h3 className="text-2xl font-extrabold text-cream mt-1">{project.title}</h3>
            <p className="text-sm text-cream/75 mt-2 line-clamp-2">{project.shortSummary}</p>
          </div>
        </div>

        {/* BACK FACE (Warm Cream Criteria & Action Card) */}
        <div
          className="absolute inset-0 backface-hidden rotate-y-180 rounded-[28px] bg-cream text-ink border border-cream-border p-6 flex flex-col justify-between shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-terracotta font-semibold">
                  What I engineered
                </span>
                <h3 className="text-xl font-extrabold text-ink mt-0.5">{project.title}</h3>
              </div>
              <button
                type="button"
                onClick={onToggleFlip}
                aria-label={`Close ${project.title} details`}
                className="p-1.5 rounded-full bg-cream-sand hover:bg-cream-border text-ink transition-colors"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <ul className="mt-4 space-y-2.5">
              {project.engineeredOn.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-ink">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-terracotta flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <p className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-2">
                Common stack
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.commonTools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-full bg-cream-sand border border-cream-border text-xs font-medium text-ink"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-terracotta w-full text-xs py-2.5"
            >
              <span>Inspect repository</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function DomainCarousel() {
  const [activeDomain, setActiveDomain] = useState<DomainId>('erp')
  const [flippedId, setFlippedId] = useState<string | null>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const activeTab = DOMAIN_TABS.find((t) => t.id === activeDomain) ?? DOMAIN_TABS[0]

  const handleDomainSelect = (domainId: DomainId) => {
    setActiveDomain(domainId)
    setFlippedId(null)

    const targetIndex = DOMAIN_PROJECTS.findIndex((p) => p.domain === domainId)
    if (trackRef.current && targetIndex >= 0) {
      const cardWidth = 336
      trackRef.current.scrollTo({
        left: Math.max(0, targetIndex * cardWidth - 16),
        behavior: 'smooth',
      })
    }
  }

  const scrollStrip = (dir: 'left' | 'right') => {
    if (!trackRef.current) return
    const delta = dir === 'left' ? -340 : 340
    trackRef.current.scrollBy({ left: delta, behavior: 'smooth' })
  }

  return (
    <section id="systems" className="py-20 sm:py-28 bg-espresso text-cream relative overflow-hidden">
      <div className="editorial-container">
        {/* Heading with morphing terracotta domain keyword */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-terracotta mb-3">
              Interactive Project Explorer · Click any card to flip
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Systems in{' '}
              <span className="inline-block min-w-[230px] text-terracotta">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeTab.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.22 }}
                    className="inline-block"
                  >
                    {activeTab.headlineWord}
                  </motion.span>
                </AnimatePresence>
              </span>{' '}
              that ship.
            </h2>
          </div>

          {/* Sliding Cream Pill Tab Bar */}
          <div className="inline-flex flex-wrap p-1.5 rounded-full bg-espresso-deep border border-espresso-border self-start lg:self-auto">
            {DOMAIN_TABS.map((tab) => {
              const active = tab.id === activeDomain
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleDomainSelect(tab.id)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                    active ? 'text-ink' : 'text-cream/70 hover:text-cream'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="domain-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-cream shadow"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Continuous Horizontal Carousel Strip */}
      <div className="relative">
        <div
          ref={trackRef}
          className="no-scrollbar flex overflow-x-auto px-4 sm:px-10 lg:px-20 py-4 scroll-smooth"
        >
          {DOMAIN_PROJECTS.map((project) => {
            const isMatchingDomain = project.domain === activeDomain
            return (
              <div
                key={project.id}
                className={`transition-opacity duration-300 ${
                  isMatchingDomain ? 'opacity-100' : 'opacity-45 hover:opacity-85'
                }`}
              >
                <FlipProjectCard
                  project={project}
                  isFlipped={flippedId === project.id}
                  onToggleFlip={() =>
                    setFlippedId((prev) => (prev === project.id ? null : project.id))
                  }
                />
              </div>
            )
          })}
        </div>

        {/* Left / Right Strip Controls */}
        <div className="editorial-container flex items-center justify-between mt-6">
          <p className="text-xs text-cream/60">
            Showing {DOMAIN_PROJECTS.length} open-source &amp; production builds across{' '}
            {DOMAIN_TABS.length} domains
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollStrip('left')}
              aria-label="Scroll projects left"
              className="p-2.5 rounded-full bg-espresso-card border border-espresso-border text-cream hover:border-terracotta transition-colors"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip('right')}
              aria-label="Scroll projects right"
              className="p-2.5 rounded-full bg-espresso-card border border-espresso-border text-cream hover:border-terracotta transition-colors"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import Link from 'next/link'
import { FiGithub, FiArrowUpRight, FiCommand, FiFileText } from 'react-icons/fi'
import { usePortfolioCms } from '@/context/PortfolioCmsContext'
import { triggerCommandPalette } from './CommandPalette'

export default function PortfolioHeader() {
  const {
    data: { profile },
  } = usePortfolioCms()

  return (
    <header className="w-full pt-5 pb-3 px-4 sm:px-8 relative z-30">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-ink inline-flex items-baseline"
        >
          <span>roh</span>
          <span className="relative inline-block">
            i
            <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-terracotta" />
          </span>
          <span>t</span>
          <span className="text-terracotta">.</span>
        </Link>

        <nav className="flex items-center gap-2.5 sm:gap-4">
          <a
            href="#systems"
            className="hidden md:inline-block text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            Systems
          </a>
          <a
            href="#freelance"
            className="hidden md:inline-block text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            Freelance
          </a>
          <a
            href="#fit-checker"
            className="hidden lg:inline-block text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            Fit Check
          </a>
          <Link
            href="/resume"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <FiFileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </Link>
          <button
            type="button"
            onClick={triggerCommandPalette}
            aria-label="Open quick command palette"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-cream-soft border border-cream-border text-xs font-mono font-semibold text-ink-muted hover:text-ink hover:border-terracotta/50 transition-colors"
          >
            <FiCommand className="w-3.5 h-3.5 text-terracotta" />
            <span>K</span>
          </button>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-terracotta transition-colors"
          >
            <FiGithub className="w-4 h-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a href="#contact" className="btn-espresso text-xs sm:text-sm py-2 px-4 sm:px-5">
            <span>Hire me</span>
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>
      </div>
    </header>
  )
}

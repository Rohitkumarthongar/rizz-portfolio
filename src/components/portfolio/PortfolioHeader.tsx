'use client'

import Link from 'next/link'
import { FiGithub, FiArrowUpRight } from 'react-icons/fi'
import { ROHIT_PROFILE } from '@/data/rohitPortfolio'

export default function PortfolioHeader() {
  return (
    <header className="w-full pt-5 pb-3 px-4 sm:px-8 relative z-30">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Hirerizz-style editorial wordmark with terracotta dot */}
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

        {/* Clean right actions */}
        <nav className="flex items-center gap-3 sm:gap-5">
          <a
            href="#systems"
            className="hidden sm:inline-block text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            Systems
          </a>
          <a
            href="#workflow"
            className="hidden sm:inline-block text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            Workflow
          </a>
          <a
            href={ROHIT_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-terracotta transition-colors"
          >
            <FiGithub className="w-4 h-4" />
            <span>GitHub</span>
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

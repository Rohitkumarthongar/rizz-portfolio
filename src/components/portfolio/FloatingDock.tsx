'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiPlay,
  FiMenu,
  FiX,
  FiHelpCircle,
  FiChevronRight,
  FiSearch,
} from 'react-icons/fi'
import { triggerCommandPalette } from './CommandPalette'

const MENU_ITEMS = [
  { label: 'Systems Explorer', href: '#systems' },
  { label: 'Engineering Flow', href: '#workflow' },
  { label: 'Connected Stack', href: '#architecture' },
  { label: 'Interactive Map', href: '#ecosystem-map' },
  { label: 'Freelance Services', href: '#freelance' },
  { label: 'Stack Fit Checker', href: '#fit-checker' },
]

export default function FloatingDock() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center">
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="mb-3 w-56 rounded-2xl bg-cream-soft/95 backdrop-blur-xl border border-cream-border shadow-2xl p-2"
          >
            {MENU_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-ink hover:bg-cream-sand transition-colors"
              >
                <span>{item.label}</span>
                <FiChevronRight className="w-4 h-4 text-ink-muted" />
              </a>
            ))}
            <div className="my-1 border-t border-cream-border" />
            <Link
              href="/resume"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-terracotta hover:bg-cream-sand transition-colors"
            >
              <span>Editorial Resume</span>
              <FiChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.45 }}
        className="flex items-center gap-1 p-1.5 rounded-full bg-cream-soft/85 backdrop-blur-xl border border-cream-border shadow-[0_14px_40px_rgba(34,26,21,0.14)]"
      >
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta hover:bg-terracotta-hover text-white text-xs sm:text-sm font-semibold transition-all active:scale-95"
        >
          <FiPlay className="w-3.5 h-3.5 fill-current" />
          <span>Start a project</span>
        </a>

        <button
          type="button"
          onClick={() => {
            setMenuOpen(false)
            triggerCommandPalette()
          }}
          aria-label="Search repos and shortcuts"
          className="p-2.5 rounded-full text-ink hover:bg-cream-sand transition-colors"
        >
          <FiSearch className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`p-2.5 rounded-full transition-colors ${
            menuOpen ? 'bg-espresso text-cream' : 'text-ink hover:bg-cream-sand'
          }`}
        >
          {menuOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
        </button>

        <a
          href="#faq"
          aria-label="Common questions"
          onClick={() => setMenuOpen(false)}
          className="p-2.5 rounded-full text-ink hover:bg-cream-sand transition-colors"
        >
          <FiHelpCircle className="w-4 h-4" />
        </a>
      </motion.div>
    </div>
  )
}

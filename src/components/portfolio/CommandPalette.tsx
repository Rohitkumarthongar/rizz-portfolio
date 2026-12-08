'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiSearch,
  FiCommand,
  FiArrowUpRight,
  FiCopy,
  FiCheck,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiCompass,
  FiX,
} from 'react-icons/fi'
import { usePortfolioCms } from '@/context/PortfolioCmsContext'

interface PaletteItem {
  id: string
  group: 'Actions' | 'Sections' | 'Projects'
  title: string
  subtitle: string
  keywords: string
  icon: 'action' | 'section' | 'project' | 'copy' | 'doc' | 'github' | 'linkedin'
  onSelect: () => void
}

export const OPEN_PALETTE_EVENT = 'rohit:open-command-palette'

export function triggerCommandPalette() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_PALETTE_EVENT))
  }
}

export default function CommandPalette() {
  const router = useRouter()
  const {
    data: { profile, projects },
  } = usePortfolioCms()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((prev) => !prev)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }

    const onCustomOpen = () => setOpen(true)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener(OPEN_PALETTE_EVENT, onCustomOpen)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener(OPEN_PALETTE_EVENT, onCustomOpen)
    }
  }, [])

  const scrollToSection = (id: string) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    } else {
      router.push(`/#${id}`)
    }
  }

  const allItems: PaletteItem[] = useMemo(() => {
    const actions: PaletteItem[] = [
      {
        id: 'act-copy-email',
        group: 'Actions',
        title: copied ? 'Copied email to clipboard!' : `Copy email (${profile.email})`,
        subtitle: 'Quick contact',
        keywords: 'email mail contact copy',
        icon: 'copy',
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(profile.email)
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
          } catch {
            window.location.href = `mailto:${profile.email}`
          }
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        title: 'View & Print Editorial Resume',
        subtitle: '/resume · Save as PDF',
        keywords: 'resume cv pdf download',
        icon: 'doc',
        onSelect: () => {
          setOpen(false)
          router.push('/resume')
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        title: 'Open GitHub Profile',
        subtitle: 'github.com/Rohitkumarthongar',
        keywords: 'github repos code',
        icon: 'github',
        onSelect: () => {
          setOpen(false)
          window.open(profile.github, '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        title: 'Open LinkedIn Profile',
        subtitle: 'linkedin.com/in/rohitkumarsoni',
        keywords: 'linkedin profile career',
        icon: 'linkedin',
        onSelect: () => {
          setOpen(false)
          window.open(profile.linkedin, '_blank', 'noopener,noreferrer')
        },
      },
    ]

    const sections: PaletteItem[] = [
      {
        id: 'sec-systems',
        group: 'Sections',
        title: 'Systems Explorer (Flip Cards)',
        subtitle: 'ERP & Operations · Mobile & Logistics · AI & Integrations',
        keywords: 'projects systems carousel flip',
        icon: 'section',
        onSelect: () => scrollToSection('systems'),
      },
      {
        id: 'sec-workflow',
        group: 'Sections',
        title: '3-Step Engineering Flow',
        subtitle: 'Scope · Integrate · Ship & Monitor',
        keywords: 'workflow process how i build',
        icon: 'section',
        onSelect: () => scrollToSection('workflow'),
      },
      {
        id: 'sec-arch',
        group: 'Sections',
        title: 'Connected Architecture Scroll Morph',
        subtitle: 'Legacy CSV → Connected Engineering Hub',
        keywords: 'architecture scroll morph svg',
        icon: 'section',
        onSelect: () => scrollToSection('architecture'),
      },
      {
        id: 'sec-map',
        group: 'Sections',
        title: 'Interactive Isometric Tech Map',
        subtitle: 'Clickable rooftop pins',
        keywords: 'map city isometric pins',
        icon: 'section',
        onSelect: () => scrollToSection('ecosystem-map'),
      },
      {
        id: 'sec-freelance',
        group: 'Sections',
        title: 'Freelance & Consulting Packages',
        subtitle: 'Custom ERPNext · Integrations · Android & Next.js',
        keywords: 'freelance consulting hire sprint pricing services',
        icon: 'section',
        onSelect: () => scrollToSection('freelance'),
      },
      {
        id: 'sec-fit',
        group: 'Sections',
        title: 'Role & Project Fit Checker',
        subtitle: 'Paste a job description to score stack alignment',
        keywords: 'fit checker matcher jd recruiter',
        icon: 'section',
        onSelect: () => scrollToSection('fit-checker'),
      },
      {
        id: 'sec-contact',
        group: 'Sections',
        title: 'FAQ & Direct Inquiry',
        subtitle: 'Questions & contact form',
        keywords: 'faq contact hire inquiry',
        icon: 'section',
        onSelect: () => scrollToSection('contact'),
      },
    ]

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      title: p.title,
      subtitle: `${p.subtitle} · ${p.commonTools.join(', ')}`,
      keywords: `${p.title} ${p.subtitle} ${p.tag} ${p.commonTools.join(' ')} ${p.shortSummary}`,
      icon: 'project',
      onSelect: () => {
        setOpen(false)
        window.open(p.githubUrl, '_blank', 'noopener,noreferrer')
      },
    }))

    return [...actions, ...sections, ...projectItems]
  }, [copied, router, profile, projects])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allItems
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    )
  }, [allItems, query])

  useEffect(() => {
    setActiveIdx(0)
  }, [query, open])

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      )
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault()
      filtered[activeIdx].onSelect()
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] bg-espresso-deep/65 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-cream-soft border border-cream-border shadow-2xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-cream-border bg-cream">
              <FiSearch className="w-4 h-4 text-terracotta flex-shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to a repo, section, or stack (e.g. Frappe, Kotlin, Tally)..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-subtle focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="p-1 rounded-full text-ink-muted hover:text-ink hover:bg-cream-sand transition-colors"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[55vh] overflow-y-auto p-2.5 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-ink-muted">
                  No matches found for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIdx
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={item.onSelect}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-left transition-colors ${
                        isActive ? 'bg-espresso text-cream' : 'text-ink hover:bg-cream-sand/70'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            isActive
                              ? 'bg-terracotta text-white'
                              : 'bg-cream-sand text-terracotta'
                          }`}
                        >
                          {item.icon === 'copy' ? (
                            copied ? <FiCheck className="w-4 h-4" /> : <FiCopy className="w-4 h-4" />
                          ) : item.icon === 'doc' ? (
                            <FiFileText className="w-4 h-4" />
                          ) : item.icon === 'github' ? (
                            <FiGithub className="w-4 h-4" />
                          ) : item.icon === 'linkedin' ? (
                            <FiLinkedin className="w-4 h-4" />
                          ) : item.icon === 'section' ? (
                            <FiCompass className="w-4 h-4" />
                          ) : (
                            <FiCommand className="w-4 h-4" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">{item.title}</p>
                          <p
                            className={`text-xs truncate ${
                              isActive ? 'text-cream/70' : 'text-ink-muted'
                            }`}
                          >
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full flex-shrink-0 ${
                          isActive
                            ? 'bg-white/15 text-cream'
                            : 'bg-cream-sand text-ink-muted'
                        }`}
                      >
                        {item.group}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            {/* Footer Hints inspired by Frapkeys */}
            <div className="px-5 py-2.5 bg-cream border-t border-cream-border flex items-center justify-between text-[11px] text-ink-muted font-mono">
              <span className="inline-flex items-center gap-1.5">
                Inspired by{' '}
                <a
                  href="https://github.com/Rohitkumarthongar/frapkeys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-terracotta font-semibold hover:underline inline-flex items-center gap-0.5"
                >
                  Frapkeys <FiArrowUpRight className="w-3 h-3" />
                </a>
              </span>
              <span className="hidden sm:inline">↑↓ navigate · ↵ open · esc close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

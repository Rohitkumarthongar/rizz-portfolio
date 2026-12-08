'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FiCheckCircle, FiInfo, FiArrowUpRight, FiSliders } from 'react-icons/fi'
import { usePortfolioCms } from '@/context/PortfolioCmsContext'

interface CapabilityRule {
  label: string
  keywords: string[]
  strengthNote: string
}

const CAPABILITY_RULES: CapabilityRule[] = [
  {
    label: 'ERPNext & Frappe (v15/v16)',
    keywords: ['erpnext', 'frappe', 'doctype', 'bench', 'hrms', 'accounting', 'erp'],
    strengthNote: 'Multi-tenant Frappe apps, custom DocTypes, Desk scripts & ERPNext hooks.',
  },
  {
    label: 'Python & Backend APIs',
    keywords: ['python', 'api', 'rest', 'webhook', 'fastapi', 'backend', 'postgresql', 'sql'],
    strengthNote: 'Scalable API contracts, HMAC-SHA256 ingestion, webhooks & sync queues.',
  },
  {
    label: 'Native Android (Kotlin & Compose)',
    keywords: ['android', 'kotlin', 'jetpack', 'compose', 'room', 'apk', 'mobile', 'keystore'],
    strengthNote: 'Offline-first Room ledgers, Android Keystore AES-256 & live storefront sync.',
  },
  {
    label: 'Flutter & Cross-Platform',
    keywords: ['flutter', 'dart', 'ios', 'gps', 'tracking', 'driver', 'pwa'],
    strengthNote: 'Route/fleet apps with GPS tracking and companion PWAs.',
  },
  {
    label: 'React, Next.js & TypeScript',
    keywords: ['react', 'next', 'nextjs', 'typescript', 'tailwind', 'frontend', 'portal'],
    strengthNote: 'Custom web portals & storefronts connected directly to Frappe or Node APIs.',
  },
  {
    label: 'WhatsApp, Tally, Razorpay & OCR',
    keywords: ['whatsapp', 'tally', 'razorpay', 'payment', 'ocr', 'ai', 'scanner', 'pdf'],
    strengthNote: 'Meta Cloud API, TallyPrime sync, Razorpay webhooks & ML Kit / AI OCR.',
  },
]

const PRESETS = [
  {
    label: 'ERPNext v16 Developer',
    text: 'Looking for an ERPNext & Frappe v16 developer to build custom DocTypes, multi-tenant accounting workflows, WhatsApp Cloud API alerts, and TallyPrime sync using Python.',
  },
  {
    label: 'Android + Web Commerce',
    text: 'Need a native Kotlin Jetpack Compose Android app synced with our Next.js storefront APIs, Razorpay checkout webhooks, and offline-first local storage.',
  },
  {
    label: 'Operations & AI OCR',
    text: 'We want to automate bill scanning with OCR into ERPNext, add Desk keyboard shortcuts, and build a Flutter driver tracking app with GPS.',
  },
]

export default function FitChecker() {
  const {
    data: { projects },
  } = usePortfolioCms()
  const [input, setInput] = useState(PRESETS[0].text)

  const analysis = useMemo(() => {
    const normalized = input.toLowerCase()
    const matchedCapabilities = CAPABILITY_RULES.filter((rule) =>
      rule.keywords.some((kw) => normalized.includes(kw))
    )

    const matchedProjects = projects.map((project) => {
      const haystack =
        `${project.title} ${project.subtitle} ${project.shortSummary} ${project.commonTools.join(' ')} ${project.engineeredOn.join(' ')}`.toLowerCase()
      const hits = haystack
        .split(/[\s,./·]+/)
        .filter((word) => word.length > 3 && normalized.includes(word))
      return { project, score: new Set(hits).size }
    })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((entry) => entry.project)

    const rawScore =
      input.trim().length < 15
        ? 0
        : Math.min(98, 46 + matchedCapabilities.length * 10 + matchedProjects.length * 4)

    const verdict =
      rawScore >= 85
        ? 'Strong match'
        : rawScore >= 65
        ? 'Good alignment'
        : rawScore > 0
        ? 'Partial match'
        : 'Paste a brief'

    const notes: string[] = []
    if (normalized.includes('sap') || normalized.includes('salesforce')) {
      notes.push('Specialized in Frappe/ERPNext & Laravel rather than SAP/Salesforce.')
    }
    if (normalized.includes('kubernetes') || normalized.includes('terraform')) {
      notes.push('Docker & GitHub Actions CI/CD included; heavy multi-region K8s infra can be scoped with DevOps.')
    }
    if (notes.length === 0 && rawScore > 0) {
      notes.push('All core technologies align directly with shipped repositories on GitHub.')
    }

    return {
      score: rawScore,
      verdict,
      matchedCapabilities,
      matchedProjects: matchedProjects.length > 0 ? matchedProjects : projects.slice(0, 2),
      notes,
    }
  }, [input, projects])

  return (
    <section id="fit-checker" className="py-20 sm:py-24 bg-cream-sand/55 border-y border-cream-border">
      <div className="editorial-container">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-terracotta font-semibold mb-3">
            Interactive Stack Matcher
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
            See the fit before you reach out.
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-3">
            Paste a job description or project brief to check alignment with Rohit&apos;s shipped ERPNext, mobile, and full-stack repositories.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Input Panel */}
          <div className="lg:col-span-6 editorial-card flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono font-semibold text-ink inline-flex items-center gap-1.5">
                  <FiSliders className="text-terracotta" /> Role or Project Brief
                </span>
                <span className="text-[11px] text-ink-muted">Runs 100% in browser</span>
              </div>

              {/* Quick Presets */}
              <div className="flex flex-wrap gap-2 mb-3">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setInput(preset.text)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                      input === preset.text
                        ? 'bg-espresso text-cream border-espresso'
                        : 'bg-cream border-cream-border text-ink-muted hover:text-ink'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <textarea
                rows={6}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Paste requirements (e.g., ERPNext custom app, Kotlin Jetpack Compose, WhatsApp Cloud API, Next.js portal...)"
                className="w-full p-4 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta resize-none leading-relaxed"
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-ink-muted">
              <span>Matches against 15 flagship repos &amp; core stack</span>
              <a href="#contact" className="font-bold text-terracotta hover:underline">
                Discuss this scope →
              </a>
            </div>
          </div>

          {/* Right Live Score Card (Hirerizz Style) */}
          <motion.div
            key={analysis.score}
            initial={{ opacity: 0.92 }}
            animate={{ opacity: 1 }}
            className="lg:col-span-6 editorial-card flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-cream-border">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-terracotta-soft text-terracotta text-[11px] font-bold">
                    {analysis.verdict}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-ink mt-1.5">
                    Stack Alignment Breakdown
                  </h3>
                </div>
                <div className="w-16 h-16 rounded-full border-[4px] border-terracotta bg-cream flex flex-col items-center justify-center leading-none flex-shrink-0">
                  <span className="text-lg font-extrabold text-terracotta">
                    {analysis.score}
                  </span>
                  <span className="text-[9px] text-ink-muted font-mono">/ 100</span>
                </div>
              </div>

              {/* Matched Strengths */}
              <div className="mt-4 space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold">
                  You get
                </p>
                {analysis.matchedCapabilities.length > 0 ? (
                  analysis.matchedCapabilities.slice(0, 3).map((cap) => (
                    <div
                      key={cap.label}
                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-cream border border-cream-border text-xs"
                    >
                      <FiCheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-ink">{cap.label}</p>
                        <p className="text-ink-muted text-[11px]">{cap.strengthNote}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-ink-muted">
                    Add keywords like ERPNext, Python, Kotlin, Flutter, Next.js, or WhatsApp to see matched strengths.
                  </p>
                )}
              </div>

              {/* Transparent Scope Notes */}
              <div className="mt-3 space-y-1.5">
                {analysis.notes.map((note) => (
                  <div
                    key={note}
                    className="flex items-start gap-2 px-3 py-2 rounded-xl bg-terracotta-soft/70 border border-terracotta/20 text-[11px] text-ink"
                  >
                    <FiInfo className="w-3.5 h-3.5 text-terracotta flex-shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Relevant Proof Repositories */}
            <div className="mt-4 pt-4 border-t border-cream-border">
              <p className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-2">
                Relevant repositories
              </p>
              <div className="flex flex-wrap gap-2">
                {analysis.matchedProjects.map((proj) => (
                  <a
                    key={proj.id}
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream border border-cream-border text-xs font-semibold text-ink hover:border-terracotta transition-colors"
                  >
                    <span>{proj.title}</span>
                    <FiArrowUpRight className="w-3 h-3 text-terracotta" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

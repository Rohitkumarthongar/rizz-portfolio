'use client'

import Link from 'next/link'
import { FiArrowLeft, FiPrinter, FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { DOMAIN_PROJECTS, ECOSYSTEM_STACK, ROHIT_PROFILE } from '@/data/rohitPortfolio'

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-cream text-ink py-8 sm:py-12 px-4 print:bg-white print:py-0">
      <div className="max-w-4xl mx-auto">
        {/* Top Action Bar (hidden when printing to PDF) */}
        <div className="flex items-center justify-between gap-4 mb-6 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-terracotta transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Back to portfolio</span>
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-terracotta text-xs sm:text-sm"
          >
            <FiPrinter className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        {/* Resume Sheet */}
        <article className="rounded-3xl bg-cream-soft border border-cream-border p-7 sm:p-12 shadow-xl print:shadow-none print:border-0 print:bg-white print:p-4 space-y-8">
          {/* Header */}
          <header className="border-b border-cream-border pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
                {ROHIT_PROFILE.fullName}
              </h1>
              <p className="text-base font-semibold text-terracotta mt-1">
                {ROHIT_PROFILE.role}
              </p>
              <p className="text-sm text-ink-muted mt-1">
                {ROHIT_PROFILE.company} · {ROHIT_PROFILE.availabilityLabel}
              </p>
            </div>

            <div className="space-y-1.5 text-xs text-ink-muted">
              <div className="flex items-center gap-2">
                <FiMail className="text-terracotta" />
                <a href={`mailto:${ROHIT_PROFILE.email}`} className="hover:text-ink">
                  {ROHIT_PROFILE.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <FiPhone className="text-terracotta" />
                <span>{ROHIT_PROFILE.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiMapPin className="text-terracotta" />
                <span>{ROHIT_PROFILE.location}</span>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={ROHIT_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-ink hover:text-terracotta"
                >
                  <FiGithub /> GitHub
                </a>
                <a
                  href={ROHIT_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-ink hover:text-terracotta"
                >
                  <FiLinkedin /> LinkedIn
                </a>
              </div>
            </div>
          </header>

          {/* Summary */}
          <section>
            <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-terracotta font-bold mb-2">
              Summary
            </h2>
            <p className="text-sm text-ink leading-relaxed">
              ERPNext &amp; Frappe (v15/v16) developer and full-stack mobile builder crafting tailored enterprise operations, native Kotlin &amp; Flutter applications, and clean third-party integrations (WhatsApp Cloud API, TallyPrime, Razorpay, and AI/ML Kit OCR).
            </p>
          </section>

          {/* Core Stack */}
          <section>
            <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-terracotta font-bold mb-3">
              Technical Stack
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {ECOSYSTEM_STACK.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-full bg-cream border border-cream-border text-xs font-medium text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Selected Engineering Builds */}
          <section>
            <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-terracotta font-bold mb-4">
              Selected Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DOMAIN_PROJECTS.slice(0, 8).map((proj) => (
                <div
                  key={proj.id}
                  className="p-4 rounded-2xl bg-cream border border-cream-border print:break-inside-avoid"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-ink">{proj.title}</h3>
                    <span className="text-[10px] font-mono text-terracotta font-semibold">
                      {proj.tag}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted mt-1">{proj.shortSummary}</p>
                  <ul className="mt-2 space-y-1 text-[11px] text-ink">
                    {proj.engineeredOn.slice(0, 2).map((bullet) => (
                      <li key={bullet}>• {bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </main>
  )
}

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiPlus,
  FiMinus,
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiSend,
  FiCheck,
  FiAlertCircle,
} from 'react-icons/fi'
import { usePortfolioCms } from '@/context/PortfolioCmsContext'
import { safeReadJson } from '@/lib/safeJson'

const ENGAGEMENT_TYPES = [
  'Freelance Project',
  'ERPNext Consulting',
  'Mobile / Web App',
  'Full-Time / Advisory',
]

export default function FaqAndContact() {
  const {
    data: { faqs, profile },
  } = usePortfolioCms()
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1')
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    engagementType: ENGAGEMENT_TYPES[0],
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mailto' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(
      `[${formState.engagementType}] Inquiry from ${formState.name || 'Portfolio Visitor'}`
    )
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\nEngagement: ${formState.engagementType}\n\n${formState.message}`
    )
    window.open(`mailto:${profile.email}?subject=${subject}&body=${body}`, '_blank')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      })
      const data = await safeReadJson<{ ok?: boolean; error?: string; mode?: string }>(res)

      if (!res.ok || !data?.ok) {
        setStatus('error')
        setErrorMsg(data?.error || 'Please check your input and try again.')
        return
      }

      if (data.mode === 'email_sent') {
        setStatus('sent')
        setFormState({
          name: '',
          email: '',
          engagementType: ENGAGEMENT_TYPES[0],
          message: '',
        })
      } else {
        setStatus('mailto')
        openMailtoFallback()
      }
    } catch {
      setStatus('mailto')
      openMailtoFallback()
    }
  }

  return (
    <section id="faq" className="py-20 sm:py-28 bg-cream border-t border-cream-border/70">
      <div className="editorial-container space-y-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-terracotta font-semibold mb-3">
              Common Questions
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
              Questions, answered.
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-4 leading-relaxed">
              Still unsure what stack fits your workflow? Write directly to{' '}
              <a
                href={`mailto:${profile.email}`}
                className="font-semibold text-ink underline decoration-terracotta underline-offset-4"
              >
                {profile.email}
              </a>
              .
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="btn-terracotta text-sm">
                Start a project
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-cream-border bg-cream-soft text-sm font-semibold text-ink hover:border-ink transition-colors"
              >
                <FiLinkedin className="w-4 h-4 text-terracotta" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {faqs.map((item) => {
              const isOpen = openFaqId === item.id
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-cream-soft border border-cream-border overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm sm:text-base font-bold text-ink">
                      {item.question}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                        isOpen ? 'bg-terracotta text-white' : 'bg-cream-sand text-ink'
                      }`}
                    >
                      {isOpen ? (
                        <FiMinus className="w-3.5 h-3.5" />
                      ) : (
                        <FiPlus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-5 text-sm text-ink-muted leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>

        <div
          id="contact"
          className="rounded-[32px] bg-cream-soft border border-cream-border p-6 sm:p-10 md:p-12 shadow-[0_18px_50px_rgba(34,26,21,0.06)] grid grid-cols-1 lg:grid-cols-12 gap-10"
        >
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terracotta-soft text-terracotta text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-terracotta animate-pulse" />
                Available for selective builds
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-ink mt-4">
                Let&apos;s build something dependable.
              </h3>
              <p className="text-sm text-ink-muted mt-3 leading-relaxed">
                Share your ERPNext workflow, mobile app idea, or integration challenge and I&apos;ll respond with a clear technical plan.
              </p>

              <div className="mt-6 space-y-3 text-sm">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 text-ink hover:text-terracotta transition-colors"
                >
                  <span className="w-9 h-9 rounded-xl bg-cream border border-cream-border flex items-center justify-center text-terracotta">
                    <FiMail className="w-4 h-4" />
                  </span>
                  <span className="font-medium">{profile.email}</span>
                </a>
                <a
                  href={`tel:${profile.phone}`}
                  className="flex items-center gap-3 text-ink hover:text-terracotta transition-colors"
                >
                  <span className="w-9 h-9 rounded-xl bg-cream border border-cream-border flex items-center justify-center text-terracotta">
                    <FiPhone className="w-4 h-4" />
                  </span>
                  <span className="font-medium">{profile.phone}</span>
                </a>
                <div className="flex items-center gap-3 text-ink-muted">
                  <span className="w-9 h-9 rounded-xl bg-cream border border-cream-border flex items-center justify-center text-terracotta">
                    <FiMapPin className="w-4 h-4" />
                  </span>
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-cream-border">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream border border-cream-border text-xs font-semibold text-ink hover:border-terracotta transition-colors"
              >
                <FiGithub className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream border border-cream-border text-xs font-semibold text-ink hover:border-terracotta transition-colors"
              >
                <FiLinkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-ink mb-1.5">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Ananya Rao"
                  className="w-full px-4 py-3 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta transition-all"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-ink mb-1.5">
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta transition-all"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-ink mb-2">
                Engagement type
              </span>
              <div className="flex flex-wrap gap-2">
                {ENGAGEMENT_TYPES.map((type) => {
                  const active = formState.engagementType === type
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormState({ ...formState, engagementType: type })}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        active
                          ? 'bg-espresso text-cream border-espresso'
                          : 'bg-cream border-cream-border text-ink-muted hover:text-ink'
                      }`}
                    >
                      {type}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-ink mb-1.5">
                Project or role details
              </label>
              <textarea
                id="contact-message"
                required
                minLength={10}
                rows={4}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Tell me about your ERPNext setup, Android/Flutter app, or integration goal..."
                className="w-full px-4 py-3 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta transition-all resize-none"
              />
            </div>

            {status === 'error' && (
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700">
                <FiAlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-terracotta w-full py-3.5 text-sm disabled:opacity-70"
            >
              {status === 'sending' ? (
                <span>Validating &amp; sending...</span>
              ) : status === 'sent' ? (
                <>
                  <FiCheck className="w-4 h-4" />
                  <span>Inquiry sent directly — I&apos;ll reply soon!</span>
                </>
              ) : status === 'mailto' ? (
                <>
                  <FiCheck className="w-4 h-4" />
                  <span>Validated! Opening your email client...</span>
                </>
              ) : (
                <>
                  <span>Send inquiry</span>
                  <FiSend className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

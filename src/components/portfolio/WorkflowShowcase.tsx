'use client'

import { motion } from 'framer-motion'
import { FiCheckCircle, FiAlertCircle, FiGitCommit, FiLayers } from 'react-icons/fi'

export default function WorkflowShowcase() {
  return (
    <section id="workflow" className="py-20 sm:py-28 bg-cream">
      <div className="editorial-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-terracotta font-semibold mb-3">
            How I Build
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
            See the flow before you deploy.
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-3">
            Every system is mapped from business rules to clean APIs, secure mobile clients, and automated CI checks.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Step 1: Scope real operations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -4 }}
            className="editorial-card flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-terracotta mb-4">
                <span className="w-6 h-6 rounded-full bg-terracotta text-white flex items-center justify-center text-[11px]">
                  1
                </span>
                <span>Scope real operations.</span>
              </div>

              <div className="rounded-2xl bg-cream border border-cream-border p-4 shadow-inner">
                <div className="flex items-center justify-between text-xs text-ink-muted mb-2">
                  <span className="font-semibold text-ink inline-flex items-center gap-1.5">
                    <FiLayers className="text-terracotta" /> AgencyOS
                  </span>
                  <span>Frappe v16</span>
                </div>
                <h3 className="text-base font-bold text-ink">
                  Digital Agency Operations Suite
                </h3>
                <p className="text-xs text-ink-muted mt-1">
                  Bengaluru / Remote · Multi-Tenant · Updated continuously
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {['Clients', 'Ad Ops', 'Studio', 'AI Workflows'].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-cream-soft border border-cream-border text-[11px] font-medium text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-xs text-ink-muted mt-5 leading-relaxed">
              Map real DocTypes, permissions, and accounting rules before writing custom code.
            </p>
          </motion.div>

          {/* Step 2: Engineer clean integration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="editorial-card flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-terracotta mb-4">
                <span className="w-6 h-6 rounded-full bg-terracotta text-white flex items-center justify-center text-[11px]">
                  2
                </span>
                <span>Engineer clean integration.</span>
              </div>

              <div className="rounded-2xl bg-cream border border-cream-border p-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-cream-border">
                  <div>
                    <p className="text-xs font-bold text-ink">GymOS &amp; Biometric Sync</p>
                    <p className="text-[11px] text-ink-muted">Multi-branch · ERPNext</p>
                  </div>
                  <div className="px-2.5 py-1 rounded-full bg-terracotta/10 border border-terracotta/30 text-terracotta text-xs font-extrabold">
                    99.8%
                  </div>
                </div>

                <div className="mt-3 space-y-2.5 text-xs">
                  <div>
                    <p className="font-semibold text-ink mb-1 flex items-center gap-1.5">
                      <FiCheckCircle className="text-emerald-600 w-3.5 h-3.5" />
                      Delivered
                    </p>
                    <p className="text-ink-muted">
                      HMAC-SHA256 device auth · Idempotent check-ins · Billing hooks
                    </p>
                  </div>
                  <div className="rounded-xl bg-terracotta-soft/70 border border-terracotta/20 p-2.5">
                    <p className="font-semibold text-terracotta flex items-center gap-1.5">
                      <FiAlertCircle className="w-3.5 h-3.5" />
                      Solved bottleneck
                    </p>
                    <p className="text-ink mt-0.5 text-[11px]">
                      Branch isolation with zero duplicate punches when devices reconnect.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-ink-muted mt-5 leading-relaxed">
              ERPNext stays the source of truth while mobile &amp; edge devices sync reliably.
            </p>
          </motion.div>

          {/* Step 3: Ship, monitor & support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="editorial-card flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-terracotta mb-4">
                <span className="w-6 h-6 rounded-full bg-terracotta text-white flex items-center justify-center text-[11px]">
                  3
                </span>
                <span>Ship, monitor &amp; support.</span>
              </div>

              <div className="rounded-2xl bg-cream border border-cream-border p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-ink">Suvarnika Android + Web</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-[10px]">
                    CI/CD Ready
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                  <div className="rounded-xl bg-cream-soft border border-cream-border py-2 px-1">
                    <p className="font-bold text-ink">APK</p>
                    <p className="text-ink-muted text-[10px]">GitHub Actions</p>
                  </div>
                  <div className="rounded-xl bg-cream-soft border border-cream-border py-2 px-1">
                    <p className="font-bold text-ink">Webhook</p>
                    <p className="text-ink-muted text-[10px]">Razorpay</p>
                  </div>
                  <div className="rounded-xl bg-cream-soft border border-cream-border py-2 px-1">
                    <p className="font-bold text-ink">Semgrep</p>
                    <p className="text-ink-muted text-[10px]">0 Alerts</p>
                  </div>
                </div>

                <div className="rounded-xl bg-cream-soft border border-cream-border p-2.5 text-[11px]">
                  <p className="font-semibold text-ink inline-flex items-center gap-1.5">
                    <FiGitCommit className="text-terracotta" /> Release note
                  </p>
                  <p className="text-ink-muted mt-1 italic">
                    &ldquo;Shared /api/v1 contract deployed across Next.js storefront and Kotlin app with SHA-256 update checks.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs text-ink-muted mt-5 leading-relaxed">
              Automated linting, signed releases, and documentation built into every repo.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

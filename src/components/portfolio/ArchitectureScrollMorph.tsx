'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { FiFileText, FiCheck, FiArrowUpRight } from 'react-icons/fi'
import { ROHIT_PROFILE } from '@/data/rohitPortfolio'

const LEFT_NODES = [
  { name: 'AgencyOS', tag: 'Frappe v16', y: 78 },
  { name: 'SchoolOS', tag: 'Multi-ERP', y: 158 },
  { name: 'GymOS', tag: 'Biometric', y: 238 },
  { name: 'Frapkeys', tag: 'Shortcuts', y: 318 },
]

const RIGHT_NODES = [
  { name: 'Suvarnika', tag: 'Kotlin App', y: 78 },
  { name: 'UPI Manager', tag: 'AES-256', y: 158 },
  { name: 'WhatsApp', tag: 'Cloud API', y: 238 },
  { name: 'OCR Reader', tag: 'AI Extract', y: 318 },
]

export default function ArchitectureScrollMorph() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [connectedCount, setConnectedCount] = useState(0)
  const [manualStage, setManualStage] = useState<'auto' | 'raw' | 'connected'>('auto')

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  // Morph progress from Stage 1 (raw sheet) to Stage 2 (connected hub)
  const morphProgress = useTransform(scrollYProgress, [0.12, 0.55], [0, 1])
  const connectorLength = useTransform(scrollYProgress, [0.42, 0.85], [0, 1])
  const rawOpacity = useTransform(scrollYProgress, [0.1, 0.38], [1, 0])
  const hubOpacity = useTransform(scrollYProgress, [0.22, 0.52], [0, 1])
  const hubScale = useTransform(scrollYProgress, [0.22, 0.52], [0.95, 1])
  const barWidth = useTransform(scrollYProgress, [0.15, 0.85], ['12%', '100%'])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.25) setConnectedCount(0)
    else if (latest < 0.5) setConnectedCount(4)
    else if (latest < 0.72) setConnectedCount(8)
    else setConnectedCount(12)
  })

  const showRawForced = manualStage === 'raw'
  const showConnectedForced = manualStage === 'connected'

  return (
    <section
      id="architecture"
      ref={trackRef}
      className="relative bg-cream-sand/60 border-y border-cream-border min-h-[160vh]"
    >
      <div className="sticky top-0 min-h-screen flex flex-col justify-center py-16 sm:py-20 overflow-hidden">
        <div className="editorial-container">
          {/* Dynamic Headline & Interactive Mode Switch */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-cream border border-cream-border mb-4 shadow-sm">
              {[
                { id: 'auto', label: 'Scroll-Driven' },
                { id: 'raw', label: '1. Raw Workflow' },
                { id: 'connected', label: '2. Connected Hub' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setManualStage(btn.id as 'auto' | 'raw' | 'connected')}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                    manualStage === btn.id
                      ? 'bg-espresso text-cream'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
              {showRawForced
                ? 'From fragmented manual sheets.'
                : 'One engineer. Every system connected.'}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-3">
              Scroll to watch scattered spreadsheets transform into a connected ERPNext, Android &amp; AI ecosystem.
            </p>
          </div>

          {/* Morphing Center Stage + Animated SVG Connectors */}
          <div className="relative max-w-5xl mx-auto min-h-[430px] flex items-center justify-center">
            {/* Left Floating Project Nodes + Bezier Connectors (Desktop) */}
            <div className="hidden lg:flex flex-col justify-between h-[360px] w-44 z-20">
              {LEFT_NODES.map((node, idx) => (
                <motion.div
                  key={node.name}
                  style={{
                    opacity: showConnectedForced ? 1 : showRawForced ? 0 : hubOpacity,
                  }}
                  className="px-3.5 py-2.5 rounded-2xl bg-cream-soft border border-cream-border shadow-md flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-bold text-ink">{node.name}</p>
                    <p className="text-[10px] font-mono text-terracotta">{node.tag}</p>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-terracotta" />
                </motion.div>
              ))}
            </div>

            {/* Animated SVG Bezier Lines connecting Left & Right Nodes to Center Hub */}
            <svg
              viewBox="0 0 920 390"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-10"
              aria-hidden="true"
            >
              {LEFT_NODES.map((node) => (
                <motion.path
                  key={`l-${node.name}`}
                  d={`M 176 ${node.y} C 245 ${node.y}, 240 195, 295 195`}
                  fill="none"
                  stroke="#D95338"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  style={{
                    pathLength: showConnectedForced ? 1 : showRawForced ? 0 : connectorLength,
                    opacity: showConnectedForced ? 0.75 : showRawForced ? 0 : 0.75,
                  }}
                />
              ))}
              {RIGHT_NODES.map((node) => (
                <motion.path
                  key={`r-${node.name}`}
                  d={`M 744 ${node.y} C 675 ${node.y}, 680 195, 625 195`}
                  fill="none"
                  stroke="#D95338"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  style={{
                    pathLength: showConnectedForced ? 1 : showRawForced ? 0 : connectorLength,
                    opacity: showConnectedForced ? 0.75 : showRawForced ? 0 : 0.75,
                  }}
                />
              ))}
            </svg>

            {/* Center Morphing Card */}
            <div className="relative w-full max-w-[440px] h-[400px] z-20 mx-auto lg:mx-6">
              {/* STAGE 1: Raw Legacy PDF / CSV Frame */}
              <motion.div
                style={{
                  opacity: showRawForced ? 1 : showConnectedForced ? 0 : rawOpacity,
                  pointerEvents: showConnectedForced ? 'none' : 'auto',
                }}
                className="absolute inset-0 rounded-3xl bg-white border border-cream-border shadow-xl overflow-hidden flex flex-col"
              >
                <div className="px-4 py-3 bg-[#EDE6DA] border-b border-cream-border flex items-center justify-between text-xs font-mono text-ink-muted">
                  <span className="inline-flex items-center gap-1.5 text-ink font-semibold">
                    <FiFileText /> Legacy_Operations_Sheet.csv
                  </span>
                  <span>1 / 1 · 100%</span>
                </div>
                <div className="p-6 space-y-4 text-xs text-ink-muted font-mono">
                  <p className="text-sm font-bold text-ink">
                    Unconnected Business Workflows
                  </p>
                  <div className="space-y-2.5 border-l-2 border-cream-border pl-3">
                    <p>• Manual Tally vouchers re-typed every evening</p>
                    <p>• Customer orders scattered across WhatsApp chats</p>
                    <p>• Attendance sheets exported manually from devices</p>
                    <p>• No live sync between storefront &amp; Android app</p>
                  </div>
                  <div className="pt-4 border-t border-dashed border-cream-border text-[11px] text-terracotta">
                    ↓ Scroll down to unify into one connected stack
                  </div>
                </div>
              </motion.div>

              {/* STAGE 2: Connected Rohit Engineering Hub */}
              <motion.div
                style={{
                  opacity: showConnectedForced ? 1 : showRawForced ? 0 : hubOpacity,
                  scale: showConnectedForced ? 1 : showRawForced ? 0.95 : hubScale,
                }}
                className="absolute inset-0 rounded-3xl bg-cream-soft border border-cream-border shadow-2xl overflow-hidden flex flex-col justify-between p-5 sm:p-6"
              >
                {/* Top Scroll-Driven Progress Bar + Match/Module Counter */}
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                    <span className="text-ink-muted">ARCHITECTURE SYNC</span>
                    <span className="font-bold text-terracotta">
                      {showConnectedForced ? 12 : connectedCount} connected modules
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-cream-sand overflow-hidden mb-4">
                    <motion.div
                      style={{ width: showConnectedForced ? '100%' : barWidth }}
                      className="h-full bg-terracotta rounded-full"
                    />
                  </div>

                  {/* Header with Circular Badge */}
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-terracotta-soft text-terracotta text-[10px] font-bold uppercase tracking-wider">
                        Built for Production
                      </span>
                      <h3 className="text-lg sm:text-xl font-extrabold text-ink mt-1">
                        {ROHIT_PROFILE.fullName}
                      </h3>
                      <p className="text-xs text-ink-muted">
                        ERPNext · Android · Full-Stack
                      </p>
                    </div>
                    <div className="w-14 h-14 rounded-full border-[3px] border-terracotta bg-cream flex flex-col items-center justify-center leading-none flex-shrink-0">
                      <span className="text-base font-extrabold text-terracotta">v16</span>
                      <span className="text-[9px] text-ink-muted mt-0.5">Ready</span>
                    </div>
                  </div>

                  {/* Highlighted Coral Capability Rows (Hirerizz signature!) */}
                  <div className="mt-4 space-y-2">
                    {[
                      'Multi-tenant Frappe & ERPNext SaaS backends',
                      'Offline-first Kotlin & Flutter apps with AES-256',
                      'WhatsApp Cloud, Razorpay, OCR & Tally bridges',
                    ].map((row) => (
                      <div
                        key={row}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-terracotta-soft/75 border border-terracotta/20 text-xs font-medium text-ink"
                      >
                        <FiCheck className="w-3.5 h-3.5 text-terracotta flex-shrink-0" />
                        <span>{row}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Connected Chips + CTA */}
                <div className="pt-3 border-t border-cream-border flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {['Frappe', 'Kotlin', 'Next.js', 'Docker'].map((chip) => (
                      <span
                        key={chip}
                        className="px-2 py-0.5 rounded-full bg-cream-sand text-[10px] font-mono font-semibold text-ink"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                  <a
                    href={ROHIT_PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-terracotta hover:underline inline-flex items-center gap-1 flex-shrink-0"
                  >
                    GitHub <FiArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right Floating Project Nodes (Desktop) */}
            <div className="hidden lg:flex flex-col justify-between h-[360px] w-44 z-20">
              {RIGHT_NODES.map((node) => (
                <motion.div
                  key={node.name}
                  style={{
                    opacity: showConnectedForced ? 1 : showRawForced ? 0 : hubOpacity,
                  }}
                  className="px-3.5 py-2.5 rounded-2xl bg-cream-soft border border-cream-border shadow-md flex items-center justify-between"
                >
                  <span className="w-2 h-2 rounded-full bg-terracotta" />
                  <div className="text-right">
                    <p className="text-xs font-bold text-ink">{node.name}</p>
                    <p className="text-[10px] font-mono text-terracotta">{node.tag}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile Compact Node Pills */}
          <div className="lg:hidden mt-6 flex flex-wrap justify-center gap-2">
            {[...LEFT_NODES, ...RIGHT_NODES].map((n) => (
              <span
                key={n.name}
                className="px-3 py-1 rounded-full bg-cream-soft border border-cream-border text-xs font-semibold text-ink"
              >
                {n.name} · <span className="text-terracotta font-mono">{n.tag}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

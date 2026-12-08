'use client'

import { useState } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import { FiArrowUpRight, FiX, FiMapPin } from 'react-icons/fi'
import { CITY_PINS, type CityPin } from '@/data/rohitPortfolio'

interface IsometricCityPanoramaProps {
  variant: 'hero' | 'interactive' | 'footer'
}

interface BuildingSpec {
  x: number
  y: number
  w: number
  d: number
  h: number
  tone: 'dark' | 'cream' | 'terracotta'
  label?: string
}

const BUILDINGS: BuildingSpec[] = [
  // Left cluster
  { x: 140, y: 290, w: 66, d: 52, h: 68, tone: 'dark', label: 'FRAPPE' },
  { x: 235, y: 245, w: 72, d: 56, h: 96, tone: 'terracotta', label: 'AgencyOS' },
  { x: 120, y: 390, w: 68, d: 54, h: 52, tone: 'cream', label: 'PYTHON' },
  { x: 225, y: 350, w: 74, d: 58, h: 82, tone: 'dark', label: 'ERPNEXT' },
  { x: 330, y: 280, w: 64, d: 50, h: 70, tone: 'cream', label: 'DOCKER' },
  { x: 320, y: 405, w: 70, d: 54, h: 64, tone: 'dark', label: 'TALLY' },
  // Center-right & upper skyline
  { x: 670, y: 215, w: 76, d: 58, h: 108, tone: 'dark', label: 'KOTLIN' },
  { x: 785, y: 255, w: 68, d: 52, h: 78, tone: 'terracotta', label: 'Suvarnika' },
  { x: 690, y: 345, w: 72, d: 56, h: 86, tone: 'cream', label: 'NEXT.JS' },
  { x: 805, y: 375, w: 74, d: 54, h: 72, tone: 'dark', label: 'FLUTTER' },
  { x: 915, y: 290, w: 66, d: 52, h: 88, tone: 'cream', label: 'OCR AI' },
  { x: 905, y: 405, w: 70, d: 56, h: 60, tone: 'terracotta', label: 'WhatsApp' },
  // Foreground accents
  { x: 470, y: 445, w: 76, d: 54, h: 58, tone: 'cream', label: 'UPI Ledger' },
  { x: 590, y: 445, w: 68, d: 50, h: 66, tone: 'dark', label: 'RAZORPAY' },
]

function IsometricBuilding({ b }: { b: BuildingSpec }) {
  const palette = {
    dark: {
      top: '#3B2D24',
      left: '#2A1F19',
      right: '#1D1511',
      stroke: '#4A3930',
      labelBg: '#F7F3EC',
      labelText: '#221A15',
    },
    cream: {
      top: '#FBF8F3',
      left: '#E8DFD1',
      right: '#D8CBB8',
      stroke: '#CBBBA6',
      labelBg: '#261C16',
      labelText: '#F7F3EC',
    },
    terracotta: {
      top: '#E8694E',
      left: '#D95338',
      right: '#B53E26',
      stroke: '#9B321D',
      labelBg: '#FBF8F3',
      labelText: '#221A15',
    },
  }[b.tone]

  const dx = b.w * 0.65
  const dy = b.w * 0.34
  const rx = b.d * 0.65
  const ry = b.d * 0.34

  const p0 = [b.x, b.y]
  const pLeft = [b.x - dx, b.y - dy]
  const pBack = [b.x - dx + rx, b.y - dy - ry]
  const pRight = [b.x + rx, b.y - ry]

  const t0 = [p0[0], p0[1] - b.h]
  const tLeft = [pLeft[0], pLeft[1] - b.h]
  const tBack = [pBack[0], pBack[1] - b.h]
  const tRight = [pRight[0], pRight[1] - b.h]

  const centerRoofX = (t0[0] + tBack[0]) / 2
  const centerRoofY = (t0[1] + tBack[1]) / 2

  return (
    <g>
      <polygon
        points={`${p0[0] + 6},${p0[1] + 5} ${pRight[0] + 12},${pRight[1] + 5} ${pBack[0] + 12},${pBack[1] + 5} ${pLeft[0] + 6},${pLeft[1] + 5}`}
        fill="rgba(34,26,21,0.12)"
      />
      <polygon
        points={`${p0[0]},${p0[1]} ${pLeft[0]},${pLeft[1]} ${tLeft[0]},${tLeft[1]} ${t0[0]},${t0[1]}`}
        fill={palette.left}
        stroke={palette.stroke}
        strokeWidth="1"
      />
      <polygon
        points={`${p0[0]},${p0[1]} ${pRight[0]},${pRight[1]} ${tRight[0]},${tRight[1]} ${t0[0]},${t0[1]}`}
        fill={palette.right}
        stroke={palette.stroke}
        strokeWidth="1"
      />
      {[0.28, 0.52, 0.74].map((ratio, idx) => (
        <g key={idx} opacity={b.tone === 'cream' ? 0.25 : 0.18}>
          <line
            x1={p0[0] - 6}
            y1={p0[1] - b.h * ratio}
            x2={pLeft[0] + 6}
            y2={pLeft[1] - b.h * ratio}
            stroke={b.tone === 'cream' ? '#261C16' : '#F7F3EC'}
            strokeWidth="2"
          />
          <line
            x1={p0[0] + 6}
            y1={p0[1] - b.h * ratio}
            x2={pRight[0] - 6}
            y2={pRight[1] - b.h * ratio}
            stroke={b.tone === 'cream' ? '#261C16' : '#F7F3EC'}
            strokeWidth="2"
          />
        </g>
      ))}
      <polygon
        points={`${t0[0]},${t0[1]} ${tLeft[0]},${tLeft[1]} ${tBack[0]},${tBack[1]} ${tRight[0]},${tRight[1]}`}
        fill={palette.top}
        stroke={palette.stroke}
        strokeWidth="1"
      />
      {b.label && (
        <g transform={`translate(${centerRoofX}, ${centerRoofY})`}>
          <rect
            x="-32"
            y="-10"
            width="64"
            height="19"
            rx="9.5"
            fill={palette.labelBg}
            stroke="rgba(34,26,21,0.14)"
            strokeWidth="1"
          />
          <text
            x="0"
            y="2.8"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fill={palette.labelText}
            fontFamily="var(--font-mono), monospace"
          >
            {b.label}
          </text>
        </g>
      )}
    </g>
  )
}

export default function IsometricCityPanorama({ variant }: IsometricCityPanoramaProps) {
  const [selectedPin, setSelectedPin] = useState<CityPin | null>(
    variant === 'interactive' ? CITY_PINS[0] : null
  )
  const shouldReduceMotion = useReducedMotion()

  const isFooter = variant === 'footer'
  const isHero = variant === 'hero'
  const isInteractive = variant === 'interactive'

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 22 })
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 22 })

  const backShiftX = useTransform(smoothX, [-1, 1], [-8, 8])
  const backShiftY = useTransform(smoothY, [-1, 1], [-4, 4])
  const midShiftX = useTransform(smoothX, [-1, 1], [10, -10])
  const midShiftY = useTransform(smoothY, [-1, 1], [6, -6])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || isFooter) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    rawX.set(nx)
    rawY.set(ny)
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full overflow-hidden select-none ${
        isFooter
          ? 'h-44 sm:h-52 opacity-40 pointer-events-none'
          : isHero
          ? 'h-[370px] sm:h-[440px] md:h-[500px]'
          : 'h-[430px] sm:h-[500px] md:h-[540px] rounded-3xl border border-cream-border bg-[#EFE7DA]'
      }`}
    >
      <svg
        viewBox="0 0 1100 560"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-label="Isometric engineering ecosystem illustration"
      >
        <defs>
          <linearGradient id="cityGround" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EDE4D5" />
            <stop offset="100%" stopColor="#E1D4C0" />
          </linearGradient>
          <linearGradient id="waterCanal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C8DCE3" />
            <stop offset="100%" stopColor="#A9C6D1" />
          </linearGradient>
        </defs>

        <rect width="1100" height="560" fill="url(#cityGround)" />

        {/* Subtle parallax back horizon & parks */}
        <motion.g style={shouldReduceMotion || isFooter ? undefined : { x: backShiftX, y: backShiftY }}>
          <path
            d="M 780,0 L 1100,0 L 1100,260 C 980,235 885,145 780,0 Z"
            fill="url(#waterCanal)"
            opacity="0.85"
          />
          <path
            d="M 792,0 C 892,138 985,222 1100,248"
            fill="none"
            stroke="#F7F3EC"
            strokeWidth="6"
            opacity="0.7"
          />

          <path
            d="M -20,165 C 160,150 280,210 385,280 C 460,330 590,340 725,295 C 830,260 935,285 1120,340"
            fill="none"
            stroke="#D7C8B3"
            strokeWidth="36"
            strokeLinecap="round"
          />
          <path
            d="M -20,165 C 160,150 280,210 385,280 C 460,330 590,340 725,295 C 830,260 935,285 1120,340"
            fill="none"
            stroke="#F7F3EC"
            strokeWidth="2"
            strokeDasharray="10 10"
            opacity="0.7"
          />

          <ellipse cx="360" cy="195" rx="68" ry="34" fill="#B9C9A3" opacity="0.8" />
          <ellipse cx="640" cy="175" rx="58" ry="28" fill="#B9C9A3" opacity="0.75" />
          <ellipse cx="220" cy="465" rx="75" ry="35" fill="#B9C9A3" opacity="0.7" />
          <ellipse cx="870" cy="485" rx="82" ry="36" fill="#B9C9A3" opacity="0.7" />

          {[
            [340, 185],
            [378, 200],
            [622, 168],
            [658, 180],
            [200, 455],
            [242, 470],
            [850, 478],
            [892, 490],
          ].map(([tx, ty], i) => (
            <g key={i}>
              <ellipse cx={tx} cy={ty + 4} rx="9" ry="4.5" fill="rgba(34,26,21,0.12)" />
              <circle cx={tx} cy={ty - 4} r="8" fill="#6E8B5B" />
              <circle cx={tx - 2} cy={ty - 6} r="5" fill="#82A06E" />
            </g>
          ))}
        </motion.g>

        {/* Foreground parallax rotunda & isometric towers */}
        <motion.g style={shouldReduceMotion || isFooter ? undefined : { x: midShiftX, y: midShiftY }}>
          <g transform="translate(525, 295)">
            <ellipse cx="0" cy="0" rx="118" ry="62" fill="#D5C6B1" stroke="#C4B39B" strokeWidth="2" />
            <ellipse
              cx="0"
              cy="0"
              rx="102"
              ry="52"
              fill="none"
              stroke="#F7F3EC"
              strokeWidth="2"
              strokeDasharray="6 7"
            />
            <text
              x="0"
              y="47"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="700"
              letterSpacing="2.5"
              fill="#6B5D52"
            >
              DEPLOY • INTEGRATE • SHIP • SCALE
            </text>
            <ellipse cx="0" cy="-2" rx="74" ry="39" fill="#FBF8F3" stroke="#E4DACB" strokeWidth="2" />
            <ellipse cx="0" cy="-12" rx="46" ry="24" fill="#FFFFFF" stroke="#D95338" strokeWidth="2.5" />
            <text x="0" y="-6" textAnchor="middle" fontSize="16" fontWeight="800" fill="#221A15">
              rohit<tspan fill="#D95338">.</tspan>
            </text>
          </g>

          {BUILDINGS.slice()
            .sort((a, b) => a.y - b.y)
            .map((b, idx) => (
              <IsometricBuilding key={idx} b={b} />
            ))}
        </motion.g>

        {/* Animated data packets along the canal road */}
        {!shouldReduceMotion && (
          <>
            <circle r="4.5" fill="#D95338">
              <animateMotion
                dur="7s"
                repeatCount="indefinite"
                path="M -20,165 C 160,150 280,210 385,280 C 460,330 590,340 725,295 C 830,260 935,285 1120,340"
              />
            </circle>
            <circle r="4" fill="#261C16">
              <animateMotion
                dur="9s"
                begin="2.5s"
                repeatCount="indefinite"
                path="M 1120,340 C 935,285 830,260 725,295 C 590,340 460,330 385,280 C 280,210 160,150 -20,165"
              />
            </circle>
          </>
        )}
      </svg>

      {isHero && (
        <>
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-44 sm:h-56"
            style={{
              background:
                'linear-gradient(180deg, #F7F3EC 0%, rgba(247,243,236,0.92) 38%, rgba(247,243,236,0) 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
            style={{
              background:
                'linear-gradient(0deg, #F7F3EC 0%, rgba(247,243,236,0) 100%)',
            }}
          />
        </>
      )}

      {isFooter && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #261C16 0%, rgba(38,28,22,0.55) 45%, rgba(27,19,15,0.85) 100%)',
          }}
        />
      )}

      {isInteractive && (
        <>
          {CITY_PINS.map((pin) => {
            const active = selectedPin?.id === pin.id
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setSelectedPin(pin)}
                style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                aria-label={`Inspect ${pin.companyOrApp}`}
                className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 focus:outline-none"
              >
                {!shouldReduceMotion && (
                  <span className="absolute inset-0 rounded-full bg-terracotta animate-pulseRing" />
                )}
                <span
                  className={`relative flex items-center justify-center w-9 h-9 rounded-full border-2 shadow-lg transition-transform duration-200 ${
                    active
                      ? 'bg-terracotta border-white text-white scale-110'
                      : 'bg-cream-soft border-terracotta text-terracotta group-hover:scale-110'
                  }`}
                >
                  <FiMapPin className="w-4 h-4" />
                </span>
                <span className="mt-1.5 block px-2 py-0.5 rounded-full bg-espresso/90 text-cream text-[11px] font-semibold whitespace-nowrap shadow">
                  {pin.companyOrApp}
                </span>
              </button>
            )
          })}

          <AnimatePresence mode="wait">
            {selectedPin && (
              <motion.aside
                key={selectedPin.id}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:w-[340px] z-20 rounded-2xl bg-cream-soft/95 backdrop-blur-md border border-cream-border p-5 shadow-2xl"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-terracotta font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                      {selectedPin.mode} · {selectedPin.location}
                    </span>
                    <h4 className="text-lg font-bold text-ink mt-1">
                      {selectedPin.companyOrApp}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-11 h-11 rounded-full bg-terracotta/10 border-2 border-terracotta flex flex-col items-center justify-center leading-none">
                      <span className="text-xs font-extrabold text-terracotta">
                        {selectedPin.scoreValue}
                      </span>
                      <span className="text-[8px] uppercase text-ink-muted mt-0.5">
                        {selectedPin.scoreLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedPin(null)}
                      aria-label="Close pin details"
                      className="p-1.5 rounded-full text-ink-muted hover:text-ink hover:bg-cream-sand transition-colors"
                    >
                      <FiX className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-ink-muted mt-2">{selectedPin.roleOrType}</p>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {selectedPin.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-cream-sand border border-cream-border text-[11px] font-medium text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={selectedPin.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full btn-terracotta text-xs py-2"
                >
                  Inspect on GitHub
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </motion.aside>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  )
}

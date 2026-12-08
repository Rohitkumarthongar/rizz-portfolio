'use client'

import Link from 'next/link'
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import IsometricCityPanorama from './IsometricCityPanorama'
import { usePortfolioCms } from '@/context/PortfolioCmsContext'

export default function CurvedFooter() {
  const {
    data: { profile, projects },
  } = usePortfolioCms()

  return (
    <footer className="relative bg-cream pt-10 overflow-hidden">
      <div className="relative bg-espresso text-cream rounded-t-[42px] sm:rounded-t-[68px] pt-16 sm:pt-20">
        <div className="editorial-container pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="text-2xl font-extrabold tracking-tight text-cream inline-flex items-baseline mb-4">
                <span>roh</span>
                <span className="relative inline-block">
                  i
                  <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-terracotta" />
                </span>
                <span>t</span>
                <span className="text-terracotta">.</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-cream">
                Build clean. Ship fast.
              </h2>
              <p className="text-sm text-cream/70 mt-3 max-w-sm leading-relaxed">
                {profile.fullName} — {profile.role}. Reachable anytime at{' '}
                <a
                  href={`mailto:${profile.email}`}
                  className="text-cream underline decoration-terracotta underline-offset-4"
                >
                  {profile.email}
                </a>
                .
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#contact" className="btn-terracotta text-sm px-6 py-3">
                  <span>Start a project</span>
                  <FiArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-espresso-border text-sm font-semibold text-cream/90 hover:border-terracotta transition-colors"
                >
                  Editorial Resume
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-terracotta font-semibold mb-3">
                  Explore
                </p>
                <ul className="space-y-2.5 text-cream/75">
                  <li>
                    <a href="#systems" className="hover:text-cream transition-colors">
                      Systems Explorer
                    </a>
                  </li>
                  <li>
                    <a href="#workflow" className="hover:text-cream transition-colors">
                      Engineering Flow
                    </a>
                  </li>
                  <li>
                    <a href="#architecture" className="hover:text-cream transition-colors">
                      Connected Stack
                    </a>
                  </li>
                  <li>
                    <a href="#freelance" className="hover:text-cream transition-colors">
                      Freelance Services
                    </a>
                  </li>
                  <li>
                    <a href="#fit-checker" className="hover:text-cream transition-colors">
                      Stack Fit Checker
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-terracotta font-semibold mb-3">
                  Flagship Repos
                </p>
                <ul className="space-y-2.5 text-cream/75">
                  {projects.slice(0, 4).map((proj) => (
                    <li key={proj.id}>
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-cream transition-colors"
                      >
                        {proj.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-terracotta font-semibold mb-3">
                  Connect
                </p>
                <ul className="space-y-2.5 text-cream/75">
                  <li>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-cream transition-colors"
                    >
                      <FiGithub className="w-3.5 h-3.5" /> GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-cream transition-colors"
                    >
                      <FiLinkedin className="w-3.5 h-3.5" /> LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 hover:text-cream transition-colors"
                    >
                      <FiMail className="w-3.5 h-3.5" /> Email
                    </a>
                  </li>
                  <li>
                    <Link href="/admin" className="text-cream/60 hover:text-cream transition-colors">
                      Admin CMS
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-espresso-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/55">
            <p>
              © {new Date().getFullYear()} {profile.fullName} · Built in Jaipur, India
            </p>
            <p>ERPNext &amp; Frappe · Kotlin &amp; Flutter · Next.js · Press ⌘K</p>
          </div>
        </div>

        <div className="pb-16">
          <IsometricCityPanorama variant="footer" />
        </div>
      </div>
    </footer>
  )
}

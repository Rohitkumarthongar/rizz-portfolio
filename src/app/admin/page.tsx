'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  FiArrowLeft,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiArrowUp,
  FiArrowDown,
  FiSave,
  FiDownload,
  FiRotateCcw,
  FiCheck,
  FiAlertCircle,
  FiX,
  FiLock,
} from 'react-icons/fi'
import { usePortfolioCms, type DomainProject, type FreelancePackage, type PortfolioProfile } from '@/context/PortfolioCmsContext'
import { DOMAIN_TABS, type DomainId } from '@/data/rohitPortfolio'

const BADGE_ICON_OPTIONS = ['layers', 'spark', 'target', 'doc', 'chart', 'shield', 'mobile', 'map']
const CARD_GRADIENTS = [
  { label: 'Warm Espresso', value: 'from-[#3D2B22] to-[#241914]' },
  { label: 'Deep Roast', value: 'from-[#422D23] to-[#241914]' },
  { label: 'Dark Cocoa', value: 'from-[#38271E] to-[#1F1611]' },
  { label: 'Terracotta Shade', value: 'from-[#452D24] to-[#231813]' },
]

function emptyProject(): DomainProject {
  return {
    id: `proj-${Date.now()}`,
    domain: 'erp',
    title: '',
    subtitle: '',
    shortSummary: '',
    engineeredOn: ['', '', '', ''],
    commonTools: ['Frappe v16', 'Python'],
    githubUrl: 'https://github.com/Rohitkumarthongar/',
    liveUrl: '',
    accentBg: CARD_GRADIENTS[0].value,
    badgeIcons: ['layers', 'spark'],
    tag: 'New',
  }
}

export default function AdminPage() {
  const { data, loading, requiresPassword, saveCms } = usePortfolioCms()

  const [activeTab, setActiveTab] = useState<'projects' | 'profile' | 'freelance'>('projects')
  const [domainFilter, setDomainFilter] = useState<'all' | DomainId>('all')
  const [adminPassword, setAdminPassword] = useState('')
  const [banner, setBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)
  const [saving, setSaving] = useState(false)

  // Project modal/editor state
  const [editingProject, setEditingProject] = useState<DomainProject | null>(null)
  const [isNewProject, setIsNewProject] = useState(false)
  const [toolsInput, setToolsInput] = useState('')
  const [bulletsInput, setBulletsInput] = useState('')

  // Profile form state
  const [profileForm, setProfileForm] = useState<PortfolioProfile>(data.profile)
  // Freelance & Stack state
  const [packagesForm, setPackagesForm] = useState<FreelancePackage[]>(data.freelancePackages)
  const [stackInput, setStackInput] = useState(data.stack.join(', '))

  useEffect(() => {
    setProfileForm(data.profile)
    setPackagesForm(data.freelancePackages)
    setStackInput(data.stack.join(', '))
  }, [data])

  const showToast = (type: 'ok' | 'err', text: string) => {
    setBanner({ type, text })
    setTimeout(() => setBanner(null), 5000)
  }

  const persist = async (patch: Parameters<typeof saveCms>[0], successMsg: string) => {
    setSaving(true)
    const res = await saveCms(patch, adminPassword)
    setSaving(false)

    if (!res.ok) {
      showToast('err', res.error || 'Save failed')
      return false
    }

    if (res.persisted === 'readonly') {
      showToast(
        'ok',
        `${successMsg} (Saved in browser for this session — use Export JSON to commit on read-only hosts.)`
      )
    } else {
      showToast('ok', `${successMsg} (Saved to src/data/portfolio-cms.json)`)
    }
    return true
  }

  const openNewProject = () => {
    const fresh = emptyProject()
    setIsNewProject(true)
    setEditingProject(fresh)
    setToolsInput(fresh.commonTools.join(', '))
    setBulletsInput('')
  }

  const openEditProject = (proj: DomainProject) => {
    setIsNewProject(false)
    setEditingProject({ ...proj })
    setToolsInput(proj.commonTools.join(', '))
    setBulletsInput(proj.engineeredOn.join('\n'))
  }

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProject) return

    const cleaned: DomainProject = {
      ...editingProject,
      commonTools: toolsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      engineeredOn: bulletsInput
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    }

    if (cleaned.commonTools.length === 0) cleaned.commonTools = ['Frappe']
    if (cleaned.engineeredOn.length === 0) cleaned.engineeredOn = [cleaned.shortSummary]

    const nextProjects = isNewProject
      ? [cleaned, ...data.projects]
      : data.projects.map((p) => (p.id === cleaned.id ? cleaned : p))

    const ok = await persist(
      { projects: nextProjects },
      isNewProject ? `Added "${cleaned.title}"` : `Updated "${cleaned.title}"`
    )
    if (ok) setEditingProject(null)
  }

  const handleDeleteProject = async (proj: DomainProject) => {
    if (!confirm(`Delete "${proj.title}" from your portfolio?`)) return
    const nextProjects = data.projects.filter((p) => p.id !== proj.id)
    await persist({ projects: nextProjects }, `Deleted "${proj.title}"`)
  }

  const handleMoveProject = async (projId: string, dir: -1 | 1) => {
    const idx = data.projects.findIndex((p) => p.id === projId)
    const target = idx + dir
    if (idx < 0 || target < 0 || target >= data.projects.length) return
    const copy = [...data.projects]
    const [moved] = copy.splice(idx, 1)
    copy.splice(target, 0, moved)
    await persist({ projects: copy }, `Reordered "${moved.title}"`)
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    await persist({ profile: profileForm }, 'Profile updated')
  }

  const handleSaveFreelanceAndStack = async (e: React.FormEvent) => {
    e.preventDefault()
    const nextStack = stackInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    await persist(
      { freelancePackages: packagesForm, stack: nextStack },
      'Freelance packages & stack updated'
    )
  }

  const handleReset = async () => {
    if (!confirm('Reset all projects, profile, and freelance packages back to GitHub defaults?')) {
      return
    }
    await persist({ reset: true }, 'Reset to default portfolio data')
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'portfolio-cms.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const visibleProjects =
    domainFilter === 'all'
      ? data.projects
      : data.projects.filter((p) => p.domain === domainFilter)

  return (
    <main className="min-h-screen bg-cream text-ink py-8 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Bar */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-cream-border">
          <div>
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-terracotta transition-colors"
              >
                <FiArrowLeft className="w-4 h-4" />
                <span>View Live Portfolio</span>
              </Link>
              <span className="text-cream-border">•</span>
              <Link
                href="/resume"
                className="text-xs font-semibold text-ink-muted hover:text-terracotta transition-colors"
              >
                /resume
              </Link>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink mt-2">
              Portfolio Admin CMS
            </h1>
            <p className="text-xs sm:text-sm text-ink-muted mt-1">
              Add, edit, or reorder projects, profile info, and freelance packages—updates reflect immediately across the site.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-cream-soft border border-cream-border text-xs font-semibold text-ink hover:border-terracotta transition-colors"
            >
              <FiDownload className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-cream-soft border border-cream-border text-xs font-semibold text-ink-muted hover:text-terracotta hover:border-terracotta transition-colors"
            >
              <FiRotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>
          </div>
        </header>

        {/* Optional Admin Password Input */}
        {requiresPassword && (
          <div className="rounded-2xl bg-cream-soft border border-cream-border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-ink">
              <FiLock className="text-terracotta w-4 h-4" />
              <span>ADMIN_PASSWORD is enabled on this server. Enter passcode to save changes:</span>
            </div>
            <input
              type="password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              placeholder="Admin password"
              className="px-3.5 py-2 rounded-xl bg-cream border border-cream-border text-xs text-ink focus:outline-none focus:border-terracotta sm:w-56"
            />
          </div>
        )}

        {/* Status Toast */}
        {banner && (
          <div
            className={`rounded-2xl px-4 py-3 text-xs sm:text-sm font-medium flex items-center gap-2 border ${
              banner.type === 'ok'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {banner.type === 'ok' ? (
              <FiCheck className="w-4 h-4 flex-shrink-0" />
            ) : (
              <FiAlertCircle className="w-4 h-4 flex-shrink-0" />
            )}
            <span>{banner.text}</span>
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex p-1 rounded-full bg-cream-sand border border-cream-border">
            {[
              { id: 'projects', label: `Projects (${data.projects.length})` },
              { id: 'profile', label: 'Profile & Bio' },
              { id: 'freelance', label: 'Freelance & Stack' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as 'projects' | 'profile' | 'freelance')}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'bg-espresso text-cream shadow'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'projects' && (
            <button type="button" onClick={openNewProject} className="btn-terracotta text-xs sm:text-sm">
              <FiPlus className="w-4 h-4" />
              <span>Add Project</span>
            </button>
          )}
        </div>

        {loading && (
          <div className="text-xs text-ink-muted">Syncing latest CMS data...</div>
        )}

        {/* TAB 1: PROJECTS MANAGER */}
        {activeTab === 'projects' && (
          <section className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDomainFilter('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  domainFilter === 'all'
                    ? 'bg-terracotta text-white border-terracotta'
                    : 'bg-cream-soft border-cream-border text-ink-muted hover:text-ink'
                }`}
              >
                All ({data.projects.length})
              </button>
              {DOMAIN_TABS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDomainFilter(d.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    domainFilter === d.id
                      ? 'bg-terracotta text-white border-terracotta'
                      : 'bg-cream-soft border-cream-border text-ink-muted hover:text-ink'
                  }`}
                >
                  {d.label} ({data.projects.filter((p) => p.domain === d.id).length})
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-3xl bg-cream-soft border border-cream-border p-5 flex flex-col justify-between gap-4 shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-terracotta-soft text-terracotta text-[10px] font-mono font-bold uppercase">
                          {proj.domain} · {proj.tag}
                        </span>
                        <h3 className="text-lg font-extrabold text-ink mt-1.5">{proj.title}</h3>
                        <p className="text-xs font-medium text-ink-muted">{proj.subtitle}</p>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleMoveProject(proj.id, -1)}
                          aria-label={`Move ${proj.title} up`}
                          className="p-1.5 rounded-lg bg-cream border border-cream-border text-ink-muted hover:text-ink"
                        >
                          <FiArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveProject(proj.id, 1)}
                          aria-label={`Move ${proj.title} down`}
                          className="p-1.5 rounded-lg bg-cream border border-cream-border text-ink-muted hover:text-ink"
                        >
                          <FiArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditProject(proj)}
                          aria-label={`Edit ${proj.title}`}
                          className="p-1.5 rounded-lg bg-cream border border-cream-border text-ink hover:border-terracotta"
                        >
                          <FiEdit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(proj)}
                          aria-label={`Delete ${proj.title}`}
                          className="p-1.5 rounded-lg bg-cream border border-cream-border text-red-600 hover:border-red-400"
                        >
                          <FiTrash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-ink-muted mt-2">{proj.shortSummary}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {proj.commonTools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 rounded-full bg-cream border border-cream-border text-[10px] font-mono text-ink"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="text-[11px] font-mono text-ink-muted truncate pt-2 border-t border-cream-border">
                    {proj.githubUrl}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 2: PROFILE & BIO */}
        {activeTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="editorial-card space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={profileForm.fullName}
                  onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:border-terracotta"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Company / Studio</label>
                <input
                  type="text"
                  required
                  value={profileForm.company}
                  onChange={(e) => setProfileForm({ ...profileForm, company: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:border-terracotta"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Role Title</label>
                <input
                  type="text"
                  required
                  value={profileForm.role}
                  onChange={(e) => setProfileForm({ ...profileForm, role: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:border-terracotta"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Availability Label</label>
                <input
                  type="text"
                  required
                  value={profileForm.availabilityLabel}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, availabilityLabel: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:border-terracotta"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Email</label>
                <input
                  type="email"
                  required
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:border-terracotta"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Phone</label>
                <input
                  type="text"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:border-terracotta"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Location</label>
                <input
                  type="text"
                  value={profileForm.location}
                  onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:border-terracotta"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">GitHub URL</label>
                <input
                  type="url"
                  value={profileForm.github}
                  onChange={(e) => setProfileForm({ ...profileForm, github: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:border-terracotta"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-ink mb-1.5">LinkedIn URL</label>
                <input
                  type="url"
                  value={profileForm.linkedin}
                  onChange={(e) => setProfileForm({ ...profileForm, linkedin: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:border-terracotta"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-ink mb-1.5">Hero Subline</label>
                <input
                  type="text"
                  value={profileForm.heroSubline}
                  onChange={(e) => setProfileForm({ ...profileForm, heroSubline: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:border-terracotta"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button type="submit" disabled={saving} className="btn-terracotta text-sm">
                <FiSave className="w-4 h-4" />
                <span>{saving ? 'Saving...' : 'Save Profile'}</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 3: FREELANCE PACKAGES & STACK */}
        {activeTab === 'freelance' && (
          <form onSubmit={handleSaveFreelanceAndStack} className="space-y-6">
            <div className="editorial-card">
              <label className="block text-xs font-semibold text-ink mb-2">
                Ecosystem Stack Pills (comma separated)
              </label>
              <textarea
                rows={3}
                value={stackInput}
                onChange={(e) => setStackInput(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-cream border border-cream-border text-sm text-ink focus:outline-none focus:border-terracotta"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {packagesForm.map((pkg, idx) => (
                <div key={pkg.id} className="editorial-card space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-ink-muted mb-1">
                      Package Title
                    </label>
                    <input
                      type="text"
                      value={pkg.title}
                      onChange={(e) => {
                        const copy = [...packagesForm]
                        copy[idx] = { ...pkg, title: e.target.value }
                        setPackagesForm(copy)
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-cream border border-cream-border text-sm font-bold text-ink"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-ink-muted mb-1">
                        Cadence
                      </label>
                      <input
                        type="text"
                        value={pkg.cadence}
                        onChange={(e) => {
                          const copy = [...packagesForm]
                          copy[idx] = { ...pkg, cadence: e.target.value }
                          setPackagesForm(copy)
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-cream border border-cream-border text-xs text-ink"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-ink-muted mb-1">
                        Badge
                      </label>
                      <input
                        type="text"
                        value={pkg.badge}
                        onChange={(e) => {
                          const copy = [...packagesForm]
                          copy[idx] = { ...pkg, badge: e.target.value }
                          setPackagesForm(copy)
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-cream border border-cream-border text-xs text-ink"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-ink-muted mb-1">
                      Summary
                    </label>
                    <textarea
                      rows={3}
                      value={pkg.summary}
                      onChange={(e) => {
                        const copy = [...packagesForm]
                        copy[idx] = { ...pkg, summary: e.target.value }
                        setPackagesForm(copy)
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-cream border border-cream-border text-xs text-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-ink-muted mb-1">
                      Deliverables (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={pkg.deliverables.join('\n')}
                      onChange={(e) => {
                        const copy = [...packagesForm]
                        copy[idx] = {
                          ...pkg,
                          deliverables: e.target.value
                            .split('\n')
                            .map((d) => d.trim())
                            .filter(Boolean),
                        }
                        setPackagesForm(copy)
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-cream border border-cream-border text-xs text-ink"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button type="submit" disabled={saving} className="btn-terracotta text-sm">
                <FiSave className="w-4 h-4" />
                <span>{saving ? 'Saving...' : 'Save Freelance & Stack'}</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* PROJECT ADD / EDIT MODAL */}
      {editingProject && (
        <div
          onClick={() => setEditingProject(null)}
          className="fixed inset-0 z-50 bg-espresso-deep/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveProject}
            className="w-full max-w-2xl rounded-3xl bg-cream-soft border border-cream-border p-6 sm:p-8 shadow-2xl space-y-4 my-8"
          >
            <div className="flex items-center justify-between border-b border-cream-border pb-3">
              <h2 className="text-xl font-extrabold text-ink">
                {isNewProject ? 'Add New Project' : `Edit ${editingProject.title}`}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                aria-label="Close project editor"
                className="p-1.5 rounded-full bg-cream-sand text-ink hover:bg-cream-border"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">Project Title</label>
                <input
                  type="text"
                  required
                  value={editingProject.title}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, title: e.target.value })
                  }
                  placeholder="e.g., Dairy ERP Suite"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">Subtitle</label>
                <input
                  type="text"
                  required
                  value={editingProject.subtitle}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, subtitle: e.target.value })
                  }
                  placeholder="e.g., Frappe & Offline Collection App"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">Domain Tab</label>
                <select
                  value={editingProject.domain}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      domain: e.target.value as DomainId,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink"
                >
                  {DOMAIN_TABS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">Top Badge Tag</label>
                <input
                  type="text"
                  required
                  value={editingProject.tag}
                  onChange={(e) => setEditingProject({ ...editingProject, tag: e.target.value })}
                  placeholder="e.g., Frappe v16"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Short Summary</label>
              <input
                type="text"
                required
                value={editingProject.shortSummary}
                onChange={(e) =>
                  setEditingProject({ ...editingProject, shortSummary: e.target.value })
                }
                placeholder="One-line summary shown on the front of the flip card"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink mb-1">
                What I Engineered (one bullet per line — shown on card flip)
              </label>
              <textarea
                rows={4}
                required
                value={bulletsInput}
                onChange={(e) => setBulletsInput(e.target.value)}
                placeholder={'Multi-tenant site provisioning\nHMAC-SHA256 device auth\nERPNext billing hooks'}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Common Stack (comma separated)
                </label>
                <input
                  type="text"
                  required
                  value={toolsInput}
                  onChange={(e) => setToolsInput(e.target.value)}
                  placeholder="Frappe v16, Python, Kotlin"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">GitHub URL</label>
                <input
                  type="url"
                  required
                  value={editingProject.githubUrl}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, githubUrl: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-cream border border-cream-border text-sm text-ink"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">Card Tone</label>
                <select
                  value={editingProject.accentBg}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, accentBg: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-2xl bg-cream border border-cream-border text-xs text-ink"
                >
                  {CARD_GRADIENTS.map((g) => (
                    <option key={g.label} value={g.value}>
                      {g.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">Left Badge Icon</label>
                <select
                  value={editingProject.badgeIcons[0]}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      badgeIcons: [e.target.value, editingProject.badgeIcons[1]],
                    })
                  }
                  className="w-full px-3 py-2 rounded-2xl bg-cream border border-cream-border text-xs text-ink"
                >
                  {BADGE_ICON_OPTIONS.map((ic) => (
                    <option key={ic} value={ic}>
                      {ic}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">Right Badge Icon</label>
                <select
                  value={editingProject.badgeIcons[1]}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      badgeIcons: [editingProject.badgeIcons[0], e.target.value],
                    })
                  }
                  className="w-full px-3 py-2 rounded-2xl bg-cream border border-cream-border text-xs text-ink"
                >
                  {BADGE_ICON_OPTIONS.map((ic) => (
                    <option key={ic} value={ic}>
                      {ic}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="px-5 py-2.5 rounded-full border border-cream-border text-xs font-semibold text-ink hover:bg-cream-sand"
              >
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn-terracotta text-xs sm:text-sm">
                <FiSave className="w-4 h-4" />
                <span>{saving ? 'Saving...' : 'Save Project'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  )
}

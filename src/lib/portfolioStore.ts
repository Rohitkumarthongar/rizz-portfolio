import { promises as fs } from 'fs'
import path from 'path'
import {
  DOMAIN_PROJECTS,
  ECOSYSTEM_STACK,
  FAQ_ITEMS,
  FREELANCE_PACKAGES,
  ROHIT_PROFILE,
  type DomainProject,
  type FaqItem,
  type FreelancePackage,
} from '@/data/rohitPortfolio'

export interface PortfolioProfile {
  brand: string
  fullName: string
  githubHandle: string
  role: string
  company: string
  availabilityLabel: string
  location: string
  email: string
  phone: string
  github: string
  linkedin: string
  heroHeadline: string
  heroSubline: string
}

export interface PortfolioCmsData {
  profile: PortfolioProfile
  projects: DomainProject[]
  freelancePackages: FreelancePackage[]
  stack: string[]
  faqs: FaqItem[]
  updatedAt: string
}

const DATA_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'portfolio-cms.json')

export function getDefaultCmsData(): PortfolioCmsData {
  return {
    profile: { ...ROHIT_PROFILE },
    projects: DOMAIN_PROJECTS.map((p) => ({
      ...p,
      engineeredOn: [...p.engineeredOn],
      commonTools: [...p.commonTools],
      badgeIcons: [...p.badgeIcons] as [string, string],
    })),
    freelancePackages: FREELANCE_PACKAGES.map((f) => ({
      ...f,
      deliverables: [...f.deliverables],
    })),
    stack: [...ECOSYSTEM_STACK],
    faqs: FAQ_ITEMS.map((q) => ({ ...q })),
    updatedAt: new Date(0).toISOString(),
  }
}

export async function readPortfolioCmsData(): Promise<PortfolioCmsData> {
  const defaults = getDefaultCmsData()
  try {
    const raw = await fs.readFile(DATA_FILE_PATH, 'utf-8')
    const parsed = JSON.parse(raw) as Partial<PortfolioCmsData>
    return {
      profile: { ...defaults.profile, ...(parsed.profile || {}) },
      projects: Array.isArray(parsed.projects) && parsed.projects.length > 0
        ? parsed.projects
        : defaults.projects,
      freelancePackages:
        Array.isArray(parsed.freelancePackages) && parsed.freelancePackages.length > 0
          ? parsed.freelancePackages
          : defaults.freelancePackages,
      stack: Array.isArray(parsed.stack) && parsed.stack.length > 0 ? parsed.stack : defaults.stack,
      faqs: Array.isArray(parsed.faqs) && parsed.faqs.length > 0 ? parsed.faqs : defaults.faqs,
      updatedAt: parsed.updatedAt || defaults.updatedAt,
    }
  } catch {
    return defaults
  }
}

export async function writePortfolioCmsData(
  nextData: PortfolioCmsData
): Promise<{ persisted: 'file' | 'readonly'; data: PortfolioCmsData }> {
  const payload: PortfolioCmsData = {
    ...nextData,
    updatedAt: new Date().toISOString(),
  }

  try {
    await fs.mkdir(path.dirname(DATA_FILE_PATH), { recursive: true })
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify(payload, null, 2), 'utf-8')
    return { persisted: 'file', data: payload }
  } catch {
    return { persisted: 'readonly', data: payload }
  }
}

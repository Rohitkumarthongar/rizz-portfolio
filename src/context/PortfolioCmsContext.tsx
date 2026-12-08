'use client'

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react'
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
import type { PortfolioCmsData, PortfolioProfile } from '@/lib/portfolioStore'

const DEFAULT_CLIENT_DATA: PortfolioCmsData = {
  profile: { ...ROHIT_PROFILE },
  projects: DOMAIN_PROJECTS,
  freelancePackages: FREELANCE_PACKAGES,
  stack: ECOSYSTEM_STACK,
  faqs: FAQ_ITEMS,
  updatedAt: '',
}

const LOCAL_STORAGE_KEY = 'rohit_portfolio_cms_v1'

interface PortfolioCmsContextValue {
  data: PortfolioCmsData
  loading: boolean
  requiresPassword: boolean
  refresh: () => Promise<void>
  saveCms: (
    patch: Partial<PortfolioCmsData> & { reset?: boolean },
    adminPassword?: string
  ) => Promise<{ ok: boolean; persisted?: 'file' | 'readonly'; error?: string }>
}

const PortfolioCmsContext = createContext<PortfolioCmsContextValue>({
  data: DEFAULT_CLIENT_DATA,
  loading: false,
  requiresPassword: false,
  refresh: async () => {},
  saveCms: async () => ({ ok: false }),
})

export function PortfolioCmsProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioCmsData>(DEFAULT_CLIENT_DATA)
  const [loading, setLoading] = useState(true)
  const [requiresPassword, setRequiresPassword] = useState(false)

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/portfolio', { cache: 'no-store' })
      if (res.ok) {
        const json = await res.json()
        setRequiresPassword(Boolean(json.requiresPassword))
        const serverData: PortfolioCmsData = {
          profile: json.profile || DEFAULT_CLIENT_DATA.profile,
          projects: Array.isArray(json.projects) ? json.projects : DEFAULT_CLIENT_DATA.projects,
          freelancePackages: Array.isArray(json.freelancePackages)
            ? json.freelancePackages
            : DEFAULT_CLIENT_DATA.freelancePackages,
          stack: Array.isArray(json.stack) ? json.stack : DEFAULT_CLIENT_DATA.stack,
          faqs: Array.isArray(json.faqs) ? json.faqs : DEFAULT_CLIENT_DATA.faqs,
          updatedAt: json.updatedAt || '',
        }

        // If running on a read-only host where browser saved a newer local copy, prefer newer local copy
        try {
          const cachedRaw = localStorage.getItem(LOCAL_STORAGE_KEY)
          if (cachedRaw) {
            const cached = JSON.parse(cachedRaw) as PortfolioCmsData
            if (
              cached.updatedAt &&
              (!serverData.updatedAt || cached.updatedAt > serverData.updatedAt)
            ) {
              setData(cached)
              setLoading(false)
              return
            }
          }
        } catch {
          // ignore localStorage read issues
        }

        setData(serverData)
      }
    } catch {
      // keep default static data on network failure
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const saveCms = useCallback(
    async (
      patch: Partial<PortfolioCmsData> & { reset?: boolean },
      adminPassword?: string
    ): Promise<{ ok: boolean; persisted?: 'file' | 'readonly'; error?: string }> => {
      try {
        const res = await fetch('/api/portfolio', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...(adminPassword ? { 'x-admin-password': adminPassword } : {}),
          },
          body: JSON.stringify(patch),
        })
        const json = await res.json()

        if (!res.ok || !json.ok) {
          return { ok: false, error: json.error || 'Failed to save changes' }
        }

        const savedData: PortfolioCmsData = json.data
        setData(savedData)

        try {
          if (patch.reset) {
            localStorage.removeItem(LOCAL_STORAGE_KEY)
          } else {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(savedData))
          }
        } catch {
          // ignore localStorage quota errors
        }

        return { ok: true, persisted: json.persisted }
      } catch {
        return { ok: false, error: 'Network error while saving' }
      }
    },
    []
  )

  return (
    <PortfolioCmsContext.Provider value={{ data, loading, requiresPassword, refresh, saveCms }}>
      {children}
    </PortfolioCmsContext.Provider>
  )
}

export function usePortfolioCms() {
  return useContext(PortfolioCmsContext)
}

export type { DomainProject, FaqItem, FreelancePackage, PortfolioProfile, PortfolioCmsData }

import { NextResponse } from 'next/server'
import {
  getDefaultCmsData,
  readPortfolioCmsData,
  writePortfolioCmsData,
  type PortfolioCmsData,
} from '@/lib/portfolioStore'
import { getAdminSessionFromCookies } from '@/lib/adminAuth'

export const dynamic = 'force-dynamic'

export async function GET() {
  const data = await readPortfolioCmsData()
  return NextResponse.json(data)
}

export async function PUT(request: Request) {
  const session = await getAdminSessionFromCookies()
  if (!session.valid) {
    return NextResponse.json(
      { ok: false, error: 'Admin OTP login required to save changes.' },
      { status: 401 }
    )
  }

  try {
    const body = (await request.json()) as Partial<PortfolioCmsData> & { reset?: boolean }

    if (body.reset) {
      const defaults = getDefaultCmsData()
      const result = await writePortfolioCmsData(defaults)
      return NextResponse.json({ ok: true, ...result })
    }

    const current = await readPortfolioCmsData()
    const merged: PortfolioCmsData = {
      profile: body.profile ? { ...current.profile, ...body.profile } : current.profile,
      projects: Array.isArray(body.projects) ? body.projects : current.projects,
      freelancePackages: Array.isArray(body.freelancePackages)
        ? body.freelancePackages
        : current.freelancePackages,
      stack: Array.isArray(body.stack) ? body.stack : current.stack,
      faqs: Array.isArray(body.faqs) ? body.faqs : current.faqs,
      updatedAt: new Date().toISOString(),
    }

    const result = await writePortfolioCmsData(merged)
    return NextResponse.json({ ok: true, ...result })
  } catch {
    return NextResponse.json({ ok: false, error: 'Failed to save portfolio data' }, { status: 400 })
  }
}

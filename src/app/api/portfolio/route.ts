import { NextResponse } from 'next/server'
import {
  getDefaultCmsData,
  readPortfolioCmsData,
  writePortfolioCmsData,
  type PortfolioCmsData,
} from '@/lib/portfolioStore'

export const dynamic = 'force-dynamic'

function isAuthorized(request: Request): boolean {
  const requiredSecret = process.env.ADMIN_PASSWORD
  if (!requiredSecret) return true
  const provided = request.headers.get('x-admin-password')
  return provided === requiredSecret
}

export async function GET() {
  const data = await readPortfolioCmsData()
  return NextResponse.json({
    ...data,
    requiresPassword: Boolean(process.env.ADMIN_PASSWORD),
  })
}

export async function PUT(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: 'Invalid admin password' }, { status: 401 })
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

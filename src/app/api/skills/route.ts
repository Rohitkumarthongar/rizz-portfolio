import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const categories = await prisma.skillCategory.findMany({
      include: { skills: true },
      orderBy: { order: 'asc' },
    })
    return NextResponse.json(categories)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch skills' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const category = await prisma.skillCategory.create({
      data: {
        name: data.name,
        icon: data.icon,
        order: data.order || 0,
        skills: {
          create: data.skills || [],
        },
      },
      include: { skills: true },
    })
    return NextResponse.json(category)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create skill category' }, { status: 500 })
  }
}

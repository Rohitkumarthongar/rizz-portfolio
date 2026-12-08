import { createRequire } from 'module'

type ModelDelegate = {
  findFirst: (args?: unknown) => Promise<unknown>
  findMany: (args?: unknown) => Promise<unknown[]>
  create: (args: unknown) => Promise<unknown>
  upsert: (args: unknown) => Promise<unknown>
}

export interface PrismaClientLike {
  profile: ModelDelegate
  skillCategory: ModelDelegate
  project: ModelDelegate
  blog: ModelDelegate
  service: ModelDelegate
  testimonial: ModelDelegate
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClientLike | undefined
}

function loadPrismaClient(): PrismaClientLike {
  if (globalForPrisma.prisma) return globalForPrisma.prisma
  const req = createRequire(import.meta.url)
  const mod = req('@prisma/client') as {
    PrismaClient?: new () => PrismaClientLike
  }
  if (!mod.PrismaClient) {
    throw new Error('PrismaClient is not generated')
  }
  const instance = new mod.PrismaClient()
  if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = instance
  return instance
}

export const prisma: PrismaClientLike = new Proxy({} as PrismaClientLike, {
  get(_target, prop) {
    const client = loadPrismaClient()
    const value = (client as unknown as Record<PropertyKey, unknown>)[prop]
    return typeof value === 'function' ? value.bind(client) : value
  },
})

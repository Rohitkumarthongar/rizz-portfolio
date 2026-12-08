import type { PrismaClient } from '@prisma/client'
import { createRequire } from 'module'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

function loadPrismaClient(): PrismaClient {
  if (globalForPrisma.prisma) return globalForPrisma.prisma
  const req = createRequire(`${process.cwd()}/package.json`)
  const { PrismaClient: Client } = req('@prisma/client') as {
    PrismaClient: new () => PrismaClient
  }
  const instance = new Client()
  if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = instance
  return instance
}

export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = loadPrismaClient()
    const value = (client as unknown as Record<PropertyKey, unknown>)[prop]
    return typeof value === 'function' ? value.bind(client) : value
  },
})

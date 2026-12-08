import { createHmac, randomBytes, randomInt, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'
import { readPortfolioCmsData } from './portfolioStore'

export const OTP_COOKIE_NAME = 'rohit_admin_otp'
export const SESSION_COOKIE_NAME = 'rohit_admin_session'

const globalForSecret = globalThis as unknown as {
  __rohitAdminEphemeralSecret?: string
}

function getSigningSecret(): string {
  const envSecret =
    process.env.ADMIN_OTP_SECRET ||
    process.env.ADMIN_PASSWORD ||
    process.env.NEXTAUTH_SECRET

  if (envSecret) return envSecret

  if (!globalForSecret.__rohitAdminEphemeralSecret) {
    globalForSecret.__rohitAdminEphemeralSecret = randomBytes(32).toString('hex')
  }
  return globalForSecret.__rohitAdminEphemeralSecret
}

function signValue(payloadBase64: string): string {
  return createHmac('sha256', getSigningSecret()).update(payloadBase64).digest('base64url')
}

function safeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) return false
  return timingSafeEqual(bufA, bufB)
}

export async function getAllowedAdminEmail(): Promise<string> {
  if (process.env.ADMIN_EMAIL) {
    return process.env.ADMIN_EMAIL.trim().toLowerCase()
  }
  const cms = await readPortfolioCmsData()
  return cms.profile.email.trim().toLowerCase()
}

export function maskEmail(email: string): string {
  const [user, domain] = email.split('@')
  if (!user || !domain) return '***'
  const visible = user.slice(0, Math.min(2, user.length))
  return `${visible}***@${domain}`
}

export function generateSixDigitOtp(): string {
  return String(randomInt(100000, 999999))
}

function hashOtp(email: string, otp: string): string {
  return createHmac('sha256', getSigningSecret())
    .update(`${email.toLowerCase()}:${otp}`)
    .digest('hex')
}

export function createOtpChallengeToken(email: string, otp: string): string {
  const payload = {
    email: email.toLowerCase(),
    otpHash: hashOtp(email, otp),
    exp: Date.now() + 10 * 60 * 1000, // 10 minutes
  }
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url')
  return `${encoded}.${signValue(encoded)}`
}

export function verifyOtpChallengeToken(
  token: string | undefined,
  email: string,
  otp: string
): boolean {
  if (!token) return false
  const [encoded, sig] = token.split('.')
  if (!encoded || !sig) return false

  const expectedSig = signValue(encoded)
  if (!safeEqualString(sig, expectedSig)) return false

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8')) as {
      email: string
      otpHash: string
      exp: number
    }

    if (Date.now() > payload.exp) return false
    if (payload.email !== email.trim().toLowerCase()) return false

    const actualHash = hashOtp(email.trim().toLowerCase(), otp.trim())
    return safeEqualString(payload.otpHash, actualHash)
  } catch {
    return false
  }
}

export function createSessionToken(email: string): string {
  const payload = {
    email: email.toLowerCase(),
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  }
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url')
  return `${encoded}.${signValue(encoded)}`
}

export function verifySessionToken(token: string | undefined): { valid: boolean; email?: string } {
  if (!token) return { valid: false }
  const [encoded, sig] = token.split('.')
  if (!encoded || !sig) return { valid: false }

  const expectedSig = signValue(encoded)
  if (!safeEqualString(sig, expectedSig)) return { valid: false }

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8')) as {
      email: string
      exp: number
    }
    if (Date.now() > payload.exp) return { valid: false }
    return { valid: true, email: payload.email }
  } catch {
    return { valid: false }
  }
}

export async function getAdminSessionFromCookies(): Promise<{ valid: boolean; email?: string }> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value
  return verifySessionToken(token)
}

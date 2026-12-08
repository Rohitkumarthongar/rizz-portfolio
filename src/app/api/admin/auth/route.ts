import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { z } from 'zod'
import {
  OTP_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  createOtpChallengeToken,
  createSessionToken,
  generateSixDigitOtp,
  getAdminSessionFromCookies,
  getAllowedAdminEmail,
  maskEmail,
  verifyOtpChallengeToken,
} from '@/lib/adminAuth'

export const dynamic = 'force-dynamic'

const sendOtpSchema = z.object({
  action: z.literal('send_otp'),
  email: z.string().trim().email('Please enter a valid email address'),
})

const verifyOtpSchema = z.object({
  action: z.literal('verify_otp'),
  email: z.string().trim().email('Please enter a valid email address'),
  otp: z.string().trim().regex(/^\d{6}$/, 'Enter the 6-digit OTP code'),
})

const logoutSchema = z.object({
  action: z.literal('logout'),
})

export async function GET() {
  const allowedEmail = await getAllowedAdminEmail()
  const session = await getAdminSessionFromCookies()

  return NextResponse.json({
    authenticated: session.valid,
    email: session.valid ? session.email : undefined,
    maskedEmail: maskEmail(allowedEmail),
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    if (body?.action === 'logout') {
      logoutSchema.parse(body)
      const res = NextResponse.json({ ok: true, authenticated: false })
      res.cookies.delete(SESSION_COOKIE_NAME)
      res.cookies.delete(OTP_COOKIE_NAME)
      return res
    }

    if (body?.action === 'send_otp') {
      const parsed = sendOtpSchema.safeParse(body)
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, error: parsed.error.issues[0]?.message || 'Invalid email' },
          { status: 400 }
        )
      }

      const inputEmail = parsed.data.email.toLowerCase()
      const allowedEmail = await getAllowedAdminEmail()

      if (inputEmail !== allowedEmail) {
        return NextResponse.json(
          {
            ok: false,
            error: `Only the admin email (${maskEmail(allowedEmail)}) can request an OTP.`,
          },
          { status: 403 }
        )
      }

      const otp = generateSixDigitOtp()
      const challengeToken = createOtpChallengeToken(allowedEmail, otp)
      const resendKey = process.env.RESEND_API_KEY

      let deliveryMode: 'email' | 'dev_preview' = 'dev_preview'

      if (resendKey) {
        const emailRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.CONTACT_FROM_EMAIL || 'Portfolio Admin <onboarding@resend.dev>',
            to: [allowedEmail],
            subject: `Your Rohit Portfolio Admin OTP: ${otp}`,
            text: `Your one-time login code for /admin is: ${otp}\n\nThis code expires in 10 minutes. If you did not request this, ignore this email.`,
          }),
        })

        if (!emailRes.ok) {
          return NextResponse.json(
            { ok: false, error: 'Email provider failed to send OTP. Check RESEND_API_KEY.' },
            { status: 502 }
          )
        }
        deliveryMode = 'email'
      } else if (process.env.NODE_ENV === 'production') {
        return NextResponse.json(
          {
            ok: false,
            error: 'RESEND_API_KEY is not configured in production environment to send OTP emails.',
          },
          { status: 503 }
        )
      } else {
        console.info(`[ADMIN OTP] ${allowedEmail} -> ${otp} (valid 10m)`)
      }

      const res = NextResponse.json({
        ok: true,
        mode: deliveryMode,
        maskedEmail: maskEmail(allowedEmail),
        ...(deliveryMode === 'dev_preview' ? { devOtp: otp } : {}),
      })

      res.cookies.set(OTP_COOKIE_NAME, challengeToken, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 10 * 60,
      })

      return res
    }

    if (body?.action === 'verify_otp') {
      const parsed = verifyOtpSchema.safeParse(body)
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, error: parsed.error.issues[0]?.message || 'Invalid OTP' },
          { status: 400 }
        )
      }

      const cookieStore = await cookies()
      const challengeToken = cookieStore.get(OTP_COOKIE_NAME)?.value
      const inputEmail = parsed.data.email.toLowerCase()
      const allowedEmail = await getAllowedAdminEmail()

      if (inputEmail !== allowedEmail) {
        return NextResponse.json(
          { ok: false, error: 'Email does not match the admin account.' },
          { status: 403 }
        )
      }

      const isValid = verifyOtpChallengeToken(challengeToken, inputEmail, parsed.data.otp)
      if (!isValid) {
        return NextResponse.json(
          { ok: false, error: 'Invalid or expired OTP code. Please request a new one.' },
          { status: 401 }
        )
      }

      const sessionToken = createSessionToken(allowedEmail)
      const res = NextResponse.json({
        ok: true,
        authenticated: true,
        email: allowedEmail,
      })

      res.cookies.delete(OTP_COOKIE_NAME)
      res.cookies.set(SESSION_COOKIE_NAME, sessionToken, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 24 * 60 * 60,
      })

      return res
    }

    return NextResponse.json({ ok: false, error: 'Unsupported auth action' }, { status: 400 })
  } catch {
    return NextResponse.json({ ok: false, error: 'Authentication error' }, { status: 400 })
  }
}

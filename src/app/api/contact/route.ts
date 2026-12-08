import { NextResponse } from 'next/server'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid email address'),
  engagementType: z.string().trim().max(80).optional(),
  message: z.string().trim().min(10, 'Please share at least a brief note (10+ characters)').max(3000),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Invalid form input' },
        { status: 400 }
      )
    }

    const { name, email, engagementType, message } = parsed.data
    const resendKey = process.env.RESEND_API_KEY
    const toEmail = process.env.CONTACT_TO_EMAIL || 'rohitkumarsoni713@gmail.com'

    if (resendKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: email,
          subject: `${engagementType ? `[${engagementType}] ` : ''}Portfolio inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nEngagement: ${engagementType || 'General'}\n\n${message}`,
        }),
      })

      if (resendRes.ok) {
        return NextResponse.json({ ok: true, mode: 'email_sent' })
      }
    }

    return NextResponse.json({ ok: true, mode: 'mailto_fallback' })
  } catch {
    return NextResponse.json({ ok: false, error: 'Unable to process inquiry' }, { status: 500 })
  }
}

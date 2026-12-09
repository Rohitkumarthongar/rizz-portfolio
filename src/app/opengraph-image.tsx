import { ImageResponse } from 'next/og'

export const alt = 'Rohit Kumar Soni — ERPNext, Android & Full-Stack Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#F7F3EC',
          color: '#221A15',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', fontSize: 42, fontWeight: 800 }}>
            <span>rohit</span>
            <span style={{ color: '#D95338' }}>.</span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 22px',
              borderRadius: 999,
              backgroundColor: '#FBEAE5',
              color: '#D95338',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            Available for Freelance &amp; Consulting
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5 }}>
            Rohit Kumar Soni
          </div>
          <div style={{ fontSize: 32, fontWeight: 600, color: '#6B5D52' }}>
            ERPNext &amp; Frappe v16 · Native Android (Kotlin) · Flutter · Next.js
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid #E4DACB',
            paddingTop: 28,
            fontSize: 24,
            color: '#6B5D52',
          }}
        >
          <span>80+ Public Repositories · Jaipur, India</span>
          <span style={{ color: '#D95338', fontWeight: 700 }}>github.com/Rohitkumarthongar</span>
        </div>
      </div>
    ),
    size
  )
}

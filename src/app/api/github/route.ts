import { NextResponse } from 'next/server'

export const revalidate = 3600

const FALLBACK_STATS = {
  login: 'Rohitkumarthongar',
  publicRepos: 80,
  followers: 1,
  company: 'Hybrow Labs',
  profileUrl: 'https://github.com/Rohitkumarthongar',
  source: 'fallback',
}

export async function GET() {
  try {
    const res = await fetch('https://api.github.com/users/Rohitkumarthongar', {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'rohit-portfolio-app',
      },
      next: { revalidate: 3600 },
    })

    if (!res.ok) {
      return NextResponse.json(FALLBACK_STATS)
    }

    const text = await res.text()
    if (!text.trim()) {
      return NextResponse.json(FALLBACK_STATS)
    }
    const data = JSON.parse(text)
    return NextResponse.json({
      login: data.login || FALLBACK_STATS.login,
      publicRepos: typeof data.public_repos === 'number' ? data.public_repos : FALLBACK_STATS.publicRepos,
      followers: typeof data.followers === 'number' ? data.followers : FALLBACK_STATS.followers,
      company: data.company || FALLBACK_STATS.company,
      profileUrl: data.html_url || FALLBACK_STATS.profileUrl,
      source: 'github',
    })
  } catch {
    return NextResponse.json(FALLBACK_STATS)
  }
}

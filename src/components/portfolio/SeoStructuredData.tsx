import { readPortfolioCmsData } from '@/lib/portfolioStore'
import { getSiteUrl } from '@/lib/siteUrl'

export default async function SeoStructuredData() {
  const cms = await readPortfolioCmsData()
  const siteUrl = getSiteUrl()
  const { profile, projects, faqs, stack } = cms

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: `${profile.fullName} — Portfolio`,
        description:
          'Portfolio of Rohit Kumar Soni (Rohit Kumar Thongar): ERPNext & Frappe v16 systems, Kotlin Android & Flutter apps, Next.js portals, and freelance consulting.',
        inLanguage: 'en-IN',
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: `${profile.fullName} — ERPNext, Android & Full-Stack Developer`,
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: { '@id': `${siteUrl}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: profile.fullName,
        alternateName: ['Rohit Kumar Thongar', 'Rohit Soni', profile.githubHandle],
        url: siteUrl,
        email: `mailto:${profile.email}`,
        telephone: profile.phone,
        jobTitle: profile.role,
        worksFor: {
          '@type': 'Organization',
          name: profile.company,
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Jaipur',
          addressRegion: 'Rajasthan',
          addressCountry: 'IN',
        },
        knowsAbout: stack,
        sameAs: [profile.github, profile.linkedin],
      },
      {
        '@type': 'ItemList',
        '@id': `${siteUrl}/#projects`,
        name: 'Featured Software Projects by Rohit Kumar Soni',
        itemListElement: projects.map((proj, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            name: proj.title,
            description: `${proj.subtitle}: ${proj.shortSummary}`,
            codeRepository: proj.githubUrl,
            programmingLanguage: proj.commonTools.join(', '),
            author: { '@id': `${siteUrl}/#person` },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

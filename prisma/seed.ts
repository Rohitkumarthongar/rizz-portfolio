import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.profile.upsert({
    where: { email: 'rohitkumarsoni713@gmail.com' },
    update: {
      name: 'Rohit Kumar Soni',
      phone: '+91-82331-89764',
      title: 'ERPNext / Frappe Techno-Functional Developer & Full-Stack Builder',
      bio: 'Building ERPNext & Frappe v16 systems, native Android (Kotlin) & Flutter apps, and Next.js portals at Hybrowlabs Technologies.',
      location: 'Jaipur, Rajasthan, India',
      github: 'https://github.com/Rohitkumarthongar',
      linkedin: 'https://www.linkedin.com/in/rohitkumarsoni',
      available: true,
      currency: 'INR',
    },
    create: {
      name: 'Rohit Kumar Soni',
      email: 'rohitkumarsoni713@gmail.com',
      phone: '+91-82331-89764',
      title: 'ERPNext / Frappe Techno-Functional Developer & Full-Stack Builder',
      bio: 'Building ERPNext & Frappe v16 systems, native Android (Kotlin) & Flutter apps, and Next.js portals at Hybrowlabs Technologies.',
      location: 'Jaipur, Rajasthan, India',
      github: 'https://github.com/Rohitkumarthongar',
      linkedin: 'https://www.linkedin.com/in/rohitkumarsoni',
      available: true,
      currency: 'INR',
    },
  })

  await prisma.skillCategory.upsert({
    where: { name: 'ERPNext & Frappe' },
    update: {},
    create: {
      name: 'ERPNext & Frappe',
      icon: 'FiPackage',
      order: 1,
      skills: {
        create: [
          { name: 'Frappe Framework v15/v16', level: 10 },
          { name: 'ERPNext Accounting & Stock', level: 9 },
          { name: 'Python & Server Scripts', level: 9 },
          { name: 'Multi-Tenant SaaS', level: 9 },
        ],
      },
    },
  })

  await prisma.skillCategory.upsert({
    where: { name: 'Mobile & Frontend' },
    update: {},
    create: {
      name: 'Mobile & Frontend',
      icon: 'FiCode',
      order: 2,
      skills: {
        create: [
          { name: 'Kotlin & Jetpack Compose', level: 9 },
          { name: 'Flutter & Dart', level: 8 },
          { name: 'React & Next.js', level: 9 },
          { name: 'TypeScript & Tailwind CSS', level: 9 },
        ],
      },
    },
  })

  await prisma.project.deleteMany()
  await prisma.project.createMany({
    data: [
      {
        title: 'AgencyOS',
        description:
          'All-in-one ERPNext v16 application for digital marketing agencies covering clients, content, ads, and studio operations.',
        technologies: ['ERPNext', 'Frappe v16', 'Python', 'AI Workflows'],
        highlights: ['Client pipelines', 'Studio ops', 'CI & Frappe Semgrep checks'],
        metrics: JSON.stringify({ framework: 'Frappe v16', domain: 'Agency ERP' }),
        github: 'https://github.com/Rohitkumarthongar/AgencyOS',
        featured: true,
        order: 1,
        status: 'completed',
        clientType: 'open-source',
      },
      {
        title: 'Suvarnika Android',
        description:
          'Native Kotlin and Jetpack Compose customer app synced live with the web storefront via /api/v1 and Razorpay.',
        technologies: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'Razorpay', 'Android Keystore'],
        highlights: ['Live server sync', 'Rotating refresh tokens', 'Razorpay webhook verify'],
        metrics: JSON.stringify({ stack: 'Kotlin', sync: '100% Live' }),
        github: 'https://github.com/Rohitkumarthongar/suvrnika-android',
        featured: true,
        order: 2,
        status: 'completed',
        clientType: 'production',
      },
    ],
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

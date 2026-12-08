import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create Profile
  const profile = await prisma.profile.upsert({
    where: { email: 'developer@example.com' },
    update: {},
    create: {
      name: 'Your Name',
      email: 'developer@example.com',
      phone: '+1234567890',
      title: 'Full-Stack Developer & Freelancer',
      bio: 'Specializing in ERPNext integrations, custom ERP solutions, and enterprise applications for various industries.',
      location: 'Remote',
      github: 'https://github.com/yourusername',
      linkedin: 'https://linkedin.com/in/yourusername',
      available: true,
      hourlyRate: 75,
      currency: 'USD',
    },
  })

  // Create Skill Categories
  const frontend = await prisma.skillCategory.create({
    data: {
      name: 'Frontend Development',
      icon: 'FiCode',
      order: 1,
      skills: {
        create: [
          { name: 'React', level: 9 },
          { name: 'Next.js', level: 8 },
          { name: 'TypeScript', level: 9 },
          { name: 'Tailwind CSS', level: 8 },
          { name: 'Vue.js', level: 7 },
        ],
      },
    },
  })

  const backend = await prisma.skillCategory.create({
    data: {
      name: 'Backend Development',
      icon: 'FiServer',
      order: 2,
      skills: {
        create: [
          { name: 'Node.js', level: 9 },
          { name: 'Python', level: 8 },
          { name: 'Express.js', level: 8 },
          { name: 'FastAPI', level: 7 },
          { name: 'GraphQL', level: 7 },
        ],
      },
    },
  })

  const database = await prisma.skillCategory.create({
    data: {
      name: 'Database & DevOps',
      icon: 'FiDatabase',
      order: 3,
      skills: {
        create: [
          { name: 'PostgreSQL', level: 8 },
          { name: 'MongoDB', level: 7 },
          { name: 'Docker', level: 8 },
          { name: 'AWS', level: 7 },
          { name: 'Redis', level: 7 },
        ],
      },
    },
  })

  // Create Services
  await prisma.service.createMany({
    data: [
      {
        name: 'Custom ERP Development',
        description: 'Full-featured ERP solutions tailored to your business needs',
        icon: 'FiPackage',
        pricing: 'From $5,000',
        features: [
          'Custom module development',
          'Third-party integrations',
          'Workflow automation',
          'Custom reports & dashboards',
          'Training & documentation',
        ],
        active: true,
        order: 1,
      },
      {
        name: 'Frontend Development',
        description: 'Modern, responsive web applications with React/Next.js',
        icon: 'FiCode',
        pricing: '$75/hour',
        features: [
          'React/Next.js development',
          'Responsive design',
          'API integration',
          'Performance optimization',
          'SEO optimization',
        ],
        active: true,
        order: 2,
      },
      {
        name: 'API Development',
        description: 'RESTful and GraphQL APIs for your applications',
        icon: 'FiServer',
        pricing: '$65/hour',
        features: [
          'REST & GraphQL APIs',
          'Authentication & authorization',
          'Database design',
          'API documentation',
          'Testing & deployment',
        ],
        active: true,
        order: 3,
      },
    ],
  })

  // Create Projects
  await prisma.project.createMany({
    data: [
      {
        title: 'ERPNext Third-Party Integration',
        description: 'Complete integration solution connecting ERPNext with external APIs, payment gateways, and logistics providers',
        technologies: ['ERPNext', 'Python', 'REST APIs', 'PostgreSQL', 'Docker'],
        highlights: [
          'Custom API connectors',
          'Real-time synchronization',
          'Webhook automation',
          'Error handling & logging',
        ],
        metrics: JSON.stringify({ integrations: '15+', uptime: '99.8%', sync: 'Real-time' }),
        github: 'https://github.com',
        live: 'https://demo.com',
        featured: true,
        order: 1,
        status: 'completed',
        clientType: 'freelance',
      },
      {
        title: 'E-commerce Platform',
        description: 'Full-stack e-commerce solution with custom admin panel and payment integration',
        technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
        highlights: [
          'Custom admin dashboard',
          'Payment gateway integration',
          'Inventory management',
          'Order tracking system',
        ],
        metrics: JSON.stringify({ users: '10K+', orders: '50K+', uptime: '99.9%' }),
        github: 'https://github.com',
        live: 'https://demo.com',
        featured: true,
        order: 2,
        status: 'completed',
        clientType: 'agency',
      },
    ],
  })

  // Create Blogs
  await prisma.blog.createMany({
    data: [
      {
        title: 'Building Scalable APIs with Node.js',
        slug: 'building-scalable-apis-nodejs',
        excerpt: 'Learn best practices for building production-ready APIs with Node.js and Express',
        content: 'Full blog content here...',
        category: 'Backend',
        tags: ['Node.js', 'API', 'Express'],
        readTime: '8 min read',
        published: true,
        featured: true,
      },
      {
        title: 'Modern React Patterns in 2026',
        slug: 'modern-react-patterns-2026',
        excerpt: 'Explore the latest React patterns and best practices for building maintainable applications',
        content: 'Full blog content here...',
        category: 'Frontend',
        tags: ['React', 'JavaScript', 'Patterns'],
        readTime: '10 min read',
        published: true,
        featured: false,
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

export interface Profile {
  id: string
  name: string
  email: string
  phone?: string
  title: string
  bio: string
  avatar?: string
  resume?: string
  location?: string
  website?: string
  github?: string
  linkedin?: string
  twitter?: string
  available: boolean
  hourlyRate?: number
  currency: string
}

export interface SkillCategory {
  id: string
  name: string
  icon: string
  order: number
  skills: Skill[]
}

export interface Skill {
  id: string
  name: string
  level: number
  categoryId: string
}

export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  highlights: string[]
  metrics?: Record<string, string>
  github?: string
  live?: string
  image?: string
  featured: boolean
  order: number
  status: string
  clientType?: string
}

export interface Blog {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  tags: string[]
  readTime: string
  published: boolean
  featured: boolean
  image?: string
  createdAt: Date
}

export interface Service {
  id: string
  name: string
  description: string
  icon: string
  pricing?: string
  features: string[]
  active: boolean
  order: number
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company?: string
  content: string
  rating: number
  avatar?: string
  projectId?: string
  featured: boolean
}

export interface Experience {
  id: string
  title: string
  company: string
  location?: string
  type: string
  startDate: Date
  endDate?: Date
  current: boolean
  description: string
  achievements: string[]
  technologies: string[]
  order: number
}

export interface ThemeConfig {
  id: string
  primaryColor: string
  accentColor: string
  fontFamily: string
  showFreelance: boolean
  showAvailability: boolean
  showRates: boolean
}

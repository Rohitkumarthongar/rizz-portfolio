'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  date: string
  readTime: string
  category: string
  tags: string[]
}

interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  highlights: string[]
  metrics?: { [key: string]: string }
  github: string
  live: string
}

interface DataContextType {
  blogs: BlogPost[]
  projects: Project[]
  setBlogs: (blogs: BlogPost[]) => void
  setProjects: (projects: Project[]) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

const defaultBlogs: BlogPost[] = [
  {
    id: '1',
    title: 'Building Custom Frontends for ERPNext: A Complete Guide',
    excerpt: 'Learn how to build modern, responsive frontends using React/Vue.js that seamlessly connect to ERPNext backend APIs for enhanced user experience.',
    date: '2026-02-12',
    readTime: '10 min read',
    category: 'Frontend',
    tags: ['ERPNext', 'React', 'Frappe API'],
  },
  {
    id: '2',
    title: 'ERP Solutions for Textile Manufacturing Industry',
    excerpt: 'Discover how specialized ERP systems can streamline textile production, quality control, and inventory management with real-time tracking.',
    date: '2026-02-10',
    readTime: '8 min read',
    category: 'Textile',
    tags: ['Textile', 'Manufacturing', 'ERPNext'],
  },
  {
    id: '3',
    title: 'Solar Industry Management: From Installation to Maintenance',
    excerpt: 'Complete guide to implementing ERP solutions for solar panel companies, covering project management, CRM, and energy analytics.',
    date: '2026-02-08',
    readTime: '12 min read',
    category: 'Solar',
    tags: ['Solar', 'Project Management', 'CRM'],
  },
]

const defaultProjects: Project[] = [
  {
    id: '1',
    title: 'ERPNext Third-Party Integration',
    description: 'Complete integration solution connecting ERPNext with external APIs, payment gateways, and logistics providers for seamless business operations',
    technologies: ['ERPNext', 'Frappe', 'Python', 'REST APIs', 'PostgreSQL', 'Redis', 'Docker'],
    highlights: ['Custom API connectors', 'Real-time sync', 'Webhook automation', 'Error handling & logging'],
    metrics: { integrations: '15+', uptime: '99.8%', sync: 'Real-time' },
    github: 'https://github.com',
    live: 'https://demo.com',
  },
  {
    id: '2',
    title: 'Textile Industry ERP with Custom Frontend',
    description: 'Comprehensive ERP solution for textile manufacturing with custom React frontend, production planning, inventory tracking, and quality control modules',
    technologies: ['React', 'ERPNext', 'Frappe', 'Python', 'PostgreSQL', 'Material-UI', 'WebSocket'],
    highlights: ['Custom UI/UX', 'Production tracking', 'Quality management', 'Real-time dashboards'],
    metrics: { units: '20+', efficiency: '+35%', tracking: 'Real-time' },
    github: 'https://github.com',
    live: 'https://demo.com',
  },
]

export function DataProvider({ children }: { children: ReactNode }) {
  const [blogs, setBlogsState] = useState<BlogPost[]>(defaultBlogs)
  const [projects, setProjectsState] = useState<Project[]>(defaultProjects)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedBlogs = localStorage.getItem('portfolio_blogs')
    const savedProjects = localStorage.getItem('portfolio_projects')

    if (savedBlogs) {
      setBlogsState(JSON.parse(savedBlogs))
    }
    if (savedProjects) {
      setProjectsState(JSON.parse(savedProjects))
    }
    setIsLoaded(true)
  }, [])

  const setBlogs = (newBlogs: BlogPost[]) => {
    setBlogsState(newBlogs)
    localStorage.setItem('portfolio_blogs', JSON.stringify(newBlogs))
  }

  const setProjects = (newProjects: Project[]) => {
    setProjectsState(newProjects)
    localStorage.setItem('portfolio_projects', JSON.stringify(newProjects))
  }

  if (!isLoaded) {
    return null // or a loading spinner
  }

  return (
    <DataContext.Provider value={{ blogs, projects, setBlogs, setProjects }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

'use client'

import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { useData } from '@/context/DataContext'

const projects = [
  {
    title: 'ERPNext Third-Party Integration',
    description: 'Complete integration solution connecting ERPNext with external APIs, payment gateways, and logistics providers for seamless business operations',
    technologies: ['ERPNext', 'Frappe', 'Python', 'REST APIs', 'PostgreSQL', 'Redis', 'Docker'],
    highlights: ['Custom API connectors', 'Real-time sync', 'Webhook automation', 'Error handling & logging'],
    metrics: { integrations: '15+', uptime: '99.8%', sync: 'Real-time' },
    github: 'https://github.com',
    live: 'https://demo.com'
  },
  {
    title: 'Textile Industry ERP with Custom Frontend',
    description: 'Comprehensive ERP solution for textile manufacturing with custom React frontend, production planning, inventory tracking, and quality control modules',
    technologies: ['React', 'ERPNext', 'Frappe', 'Python', 'PostgreSQL', 'Material-UI', 'WebSocket'],
    highlights: ['Custom UI/UX', 'Production tracking', 'Quality management', 'Real-time dashboards'],
    metrics: { units: '20+', efficiency: '+35%', tracking: 'Real-time' },
    github: 'https://github.com',
    live: 'https://demo.com'
  },
  {
    title: 'Solar Industry Management System',
    description: 'End-to-end ERP solution for solar panel installation companies with project management, inventory, CRM, and custom frontend for client portal',
    technologies: ['Next.js', 'ERPNext', 'Python', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'Chart.js'],
    highlights: ['Project tracking', 'Installation scheduling', 'Client portal', 'Energy analytics'],
    metrics: { projects: '100+', clients: '50+', ROI: '+40%' },
    github: 'https://github.com',
    live: 'https://demo.com'
  },
  {
    title: 'Complete POS for Retail & Wholesale',
    description: 'Full-featured Point of Sale system with inventory management, billing, customer management, and comprehensive web portal for retail and wholesale businesses',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'TypeScript', 'Electron', 'Tailwind CSS'],
    highlights: ['Offline-first POS', 'Multi-store support', 'Invoice generation', 'Web admin portal'],
    metrics: { stores: '50+', transactions: '10K+/day', response: '< 100ms' },
    github: 'https://github.com',
    live: 'https://demo.com'
  },
  {
    title: 'Dairy ERP System',
    description: 'Specialized ERP solution for dairy industry with online/offline capabilities, milk collection tracking, farmer payments, and Windows desktop application',
    technologies: ['Python', 'Frappe', 'React', 'Electron', 'SQLite', 'PostgreSQL', 'PWA'],
    highlights: ['Offline data sync', 'Milk collection module', 'Farmer portal', 'Windows desktop app'],
    metrics: { farmers: '500+', collections: 'Daily', sync: 'Auto' },
    github: 'https://github.com',
    live: 'https://demo.com'
  },
  {
    title: 'Custom ERP Frontend Connections',
    description: 'Modern responsive frontends built with React/Vue.js connecting to ERPNext backend, providing enhanced user experience and custom workflows',
    technologies: ['React', 'Vue.js', 'Next.js', 'Frappe API', 'TypeScript', 'Redux', 'Axios'],
    highlights: ['Custom UI components', 'API integration', 'State management', 'Responsive design'],
    metrics: { clients: '25+', performance: '+50%', satisfaction: '95%' },
    github: 'https://github.com',
    live: 'https://demo.com'
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function Projects() {
  const { projects } = useData()

  return (
    <section id="projects" className="section-container">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold mb-4 gradient-text"
        >
          Featured Projects
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-2xl"
        >
          Real-world solutions delivered for clients across retail, wholesale, dairy, textile, solar, and enterprise sectors
        </motion.p>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="card overflow-hidden group"
            >
              <div className="relative h-48 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg mb-6 overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
                  <div className="text-white text-center p-4">
                    {project.metrics && (
                      <div className="grid grid-cols-3 gap-4">
                        {Object.entries(project.metrics).map(([key, value]) => (
                          <div key={key}>
                            <div className="text-2xl font-bold">{value}</div>
                            <div className="text-xs opacity-90 capitalize">{key}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                {project.description}
              </p>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  Highlights
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {project.highlights.map((highlight, hIdx) => (
                    <li
                      key={hIdx}
                      className="text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs font-medium bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium transition-colors"
                >
                  Live Demo
                  <FiExternalLink />
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary-600 font-medium transition-colors"
                >
                  GitHub
                  <FiGithub />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

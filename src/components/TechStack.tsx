'use client'

import { motion } from 'framer-motion'

const technologies = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Python',
  'ERPNext',
  'Frappe',
  'PostgreSQL',
  'MongoDB',
  'Docker',
  'AWS',
  'Tailwind CSS',
]

export default function TechStack() {
  return (
    <section id="tech-stack" className="section-container">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-8 gradient-text">
          Technologies I Work With
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {technologies.map((tech, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.1 }}
              className="px-6 py-3 bg-white dark:bg-slate-800 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 font-medium"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

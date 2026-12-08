'use client'

import { motion } from 'framer-motion'
import { FiCode, FiServer, FiDatabase, FiTrendingUp, FiPackage, FiFileText } from 'react-icons/fi'

const skillsData = [
  {
    category: 'Frontend',
    icon: FiCode,
    skills: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Responsive Design'],
  },
  {
    category: 'Backend',
    icon: FiServer,
    skills: ['Node.js', 'Python', 'PHP', 'Express.js', 'FastAPI', 'REST APIs', 'GraphQL'],
  },
  {
    category: 'Databases & Tools',
    icon: FiDatabase,
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Docker', 'Git', 'AWS'],
  },
  {
    category: 'ERPNext Modules',
    icon: FiPackage,
    skills: ['Manufacturing', 'HRMS', 'Sales & Purchase', 'CRM', 'Inventory', 'Accounting', 'Projects'],
  },
  {
    category: 'Frappe Customization',
    icon: FiFileText,
    skills: ['Custom Scripts', 'Custom Reports', 'Dashboards', 'Custom Pages', 'Print Formats', 'Workflows'],
  },
  {
    category: 'Desktop & Integration',
    icon: FiTrendingUp,
    skills: ['Electron Apps', 'Windows Apps', 'Offline-first', 'Third-party APIs', 'Payment Gateways', 'Webhooks'],
  },
]

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  return (
    <section id="skills" className="section-container">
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
          Skills & Expertise
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-2xl"
        >
          Full-stack expertise with specialization in ERPNext, custom business solutions, and cross-platform development
        </motion.p>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillsData.map((skillGroup, idx) => {
            const Icon = skillGroup.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -5, boxShadow: '0 20px 30px rgba(6, 182, 212, 0.1)' }}
                className="card group cursor-pointer"
              >
                <div className="text-4xl mb-4 text-primary-600 group-hover:text-primary-700 transition-colors">
                  <Icon />
                </div>
                <h3 className="text-xl font-bold mb-4">{skillGroup.category}</h3>
                <div className="space-y-2">
                  {skillGroup.skills.map((skill, sIdx) => (
                    <motion.p
                      key={sIdx}
                      whileHover={{ x: 5 }}
                      className="text-slate-600 dark:text-slate-400 text-sm font-medium"
                    >
                      ✓ {skill}
                    </motion.p>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </motion.div>
    </section>
  )
}
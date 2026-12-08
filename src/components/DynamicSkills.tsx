'use client'

import { motion } from 'framer-motion'
import { useSkills } from '@/hooks/useSkills'
import * as Icons from 'react-icons/fi'

export default function DynamicSkills() {
  const { categories, loading } = useSkills()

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

  if (loading) {
    return (
      <section id="skills" className="section-container">
        <div className="text-center text-slate-400">Loading skills...</div>
      </section>
    )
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
          Full-stack expertise with specialization in modern web technologies and enterprise solutions
        </motion.p>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((category) => {
            const IconComponent = (Icons as any)[category.icon] || Icons.FiCode
            return (
              <motion.div
                key={category.id}
                variants={itemVariants}
                whileHover={{ y: -5, boxShadow: '0 20px 30px rgba(6, 182, 212, 0.1)' }}
                className="card group cursor-pointer"
              >
                <div className="text-4xl mb-4 text-primary-600 group-hover:text-primary-700 transition-colors">
                  <IconComponent />
                </div>
                <h3 className="text-xl font-bold mb-4">{category.name}</h3>
                <div className="space-y-2">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.id}
                      whileHover={{ x: 5 }}
                      className="flex items-center justify-between"
                    >
                      <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">
                        ✓ {skill.name}
                      </p>
                      <div className="flex gap-1">
                        {Array.from({ length: 10 }).map((_, i) => (
                          <div
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full ${
                              i < skill.level
                                ? 'bg-primary-500'
                                : 'bg-slate-300 dark:bg-slate-700'
                            }`}
                          />
                        ))}
                      </div>
                    </motion.div>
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

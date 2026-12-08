'use client'

import { motion } from 'framer-motion'
import { useServices } from '@/hooks/useServices'
import * as Icons from 'react-icons/fi'

export default function FreelanceServices() {
  const { services, loading } = useServices()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  if (loading || services.length === 0) {
    return null
  }

  return (
    <section id="services" className="section-container bg-slate-50 dark:bg-slate-900/50">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold mb-4 gradient-text text-center"
        >
          Freelance Services
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto text-center"
        >
          Professional services tailored to your business needs
        </motion.p>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const IconComponent = (Icons as any)[service.icon] || Icons.FiCode
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="card bg-white dark:bg-slate-800 border-2 border-transparent hover:border-primary-500 transition-all"
              >
                <div className="text-4xl mb-4 text-primary-600">
                  <IconComponent />
                </div>
                <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                {service.pricing && (
                  <p className="text-2xl font-bold text-primary-600 mb-3">
                    {service.pricing}
                  </p>
                )}
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-slate-600 dark:text-slate-400 flex items-start"
                    >
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="text-center mt-12"
        >
          <a href="#contact" className="btn-primary inline-flex items-center">
            Get Started
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

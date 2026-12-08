'use client'

import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiDownload } from 'react-icons/fi'

export default function Contact() {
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

  return (
    <section id="contact" className="section-container">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="max-w-4xl mx-auto"
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold mb-4 gradient-text text-center"
        >
          Let's Work Together
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className="text-lg text-slate-600 dark:text-slate-400 mb-12 text-center max-w-2xl mx-auto"
        >
          Interested in collaborating? I'm available for freelance projects, consulting, and full-time opportunities.
        </motion.p>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {[
            { icon: FiMail, label: 'Email', value: 'your-email@example.com', href: 'mailto:your-email@example.com' },
            { icon: FiPhone, label: 'Phone', value: '+91 (Your Number)', href: 'tel:+91...' },
            { icon: FiMapPin, label: 'Location', value: 'India', href: '#' },
          ].map(({ icon: Icon, label, value, href }, idx) => (
            <motion.a
              key={idx}
              href={href}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="card text-center hover:text-primary-600 transition-colors"
            >
              <div className="text-4xl mb-4 text-primary-600 flex justify-center">
                <Icon />
              </div>
              <h3 className="text-lg font-semibold mb-2">{label}</h3>
              <p className="text-slate-600 dark:text-slate-400">{value}</p>
            </motion.a>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={itemVariants}
          className="text-center flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="mailto:your-email@example.com" className="btn-primary">
            Start a Project
          </a>
          <a
            href="/resume.pdf"
            download="Rohit_Soni_Resume.pdf"
            className="btn-secondary flex items-center justify-center gap-2"
          >
            <FiDownload />
            Download Resume
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
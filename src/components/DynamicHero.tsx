'use client'

import { motion } from 'framer-motion'
import { FiArrowRight, FiGithub, FiLinkedin, FiMail, FiTerminal, FiDownload } from 'react-icons/fi'
import { useEffect, useState } from 'react'
import { useProfile } from '@/hooks/useProfile'

export default function DynamicHero() {
  const { profile, loading } = useProfile()
  const [text, setText] = useState('')
  const fullText = '$ whoami'
  
  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 150)
    return () => clearInterval(timer)
  }, [])

  if (loading || !profile) {
    return (
      <section className="min-h-screen flex items-center justify-center pt-20">
        <div className="animate-pulse text-slate-400">Loading...</div>
      </section>
    )
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Terminal Badge */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-950 border border-slate-700 text-green-400 font-mono text-sm mb-6">
              <FiTerminal className="animate-pulse" />
              <span>{text}</span>
              <span className="animate-pulse">_</span>
            </div>
          </motion.div>

          {/* Availability Badge */}
          {profile.available && (
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 border border-green-500 text-green-700 dark:text-green-400 text-sm mb-4 ml-3">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Available for Freelance Work
                {profile.hourlyRate && (
                  <span className="ml-2 font-semibold">
                    {profile.currency} {profile.hourlyRate}/hr
                  </span>
                )}
              </div>
            </motion.div>
          )}

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
          >
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-4 max-w-3xl mx-auto"
          >
            {profile.title}
          </motion.p>
          
          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl mx-auto"
          >
            {profile.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <a href="#projects" className="btn-primary">
              View My Work
              <FiArrowRight className="ml-2" />
            </a>
            <a href="#contact" className="btn-secondary">
              Hire Me
            </a>
            {profile.resume && (
              <a 
                href={profile.resume} 
                download 
                className="btn-secondary"
              >
                <FiDownload className="mr-2" />
                Download Resume
              </a>
            )}
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-6"
          >
            {profile.github && (
              <motion.a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="text-2xl text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors glow"
              >
                <FiGithub />
              </motion.a>
            )}
            {profile.linkedin && (
              <motion.a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="text-2xl text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors glow"
              >
                <FiLinkedin />
              </motion.a>
            )}
            <motion.a
              href={`mailto:${profile.email}`}
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="text-2xl text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors glow"
            >
              <FiMail />
            </motion.a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-16"
          >
            <p className="text-slate-600 dark:text-slate-400 text-sm">Scroll to explore</p>
            <div className="text-2xl">↓</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

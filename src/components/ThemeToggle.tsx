'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { FiSun, FiMoon, FiMonitor } from 'react-icons/fi'
import { motion } from 'framer-motion'

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, systemTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const currentTheme = theme === 'system' ? systemTheme : theme

  return (
    <div className="flex items-center gap-2 p-1 bg-slate-200 dark:bg-slate-800 rounded-lg">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setTheme('light')}
        className={`p-2 rounded-md transition-colors ${
          currentTheme === 'light'
            ? 'bg-white dark:bg-slate-700 text-primary-600'
            : 'text-slate-600 dark:text-slate-400'
        }`}
        aria-label="Light mode"
      >
        <FiSun />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setTheme('dark')}
        className={`p-2 rounded-md transition-colors ${
          currentTheme === 'dark'
            ? 'bg-white dark:bg-slate-700 text-primary-600'
            : 'text-slate-600 dark:text-slate-400'
        }`}
        aria-label="Dark mode"
      >
        <FiMoon />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setTheme('system')}
        className={`p-2 rounded-md transition-colors ${
          theme === 'system'
            ? 'bg-white dark:bg-slate-700 text-primary-600'
            : 'text-slate-600 dark:text-slate-400'
        }`}
        aria-label="System theme"
      >
        <FiMonitor />
      </motion.button>
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'
import { FiCalendar, FiClock, FiArrowRight } from 'react-icons/fi'
import { useBlogs } from '@/hooks/useBlogs'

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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function Blog() {
  const { blogs, loading } = useBlogs(true)

  if (loading || blogs.length === 0) {
    return null
  }

  return (
    <section id="blog" className="section-container">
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
          Tech Blog
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-2xl"
        >
          Insights, tutorials, and updates on web development and technology
        </motion.p>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {blogs.slice(0, 6).map((post) => (
            <motion.article
              key={post.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="card group cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
                  {post.category}
                </span>
                {post.featured && (
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300">
                    Featured
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {post.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <FiCalendar className="text-xs" />
                    {new Date(post.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiClock className="text-xs" />
                    {post.readTime}
                  </span>
                </div>
                <span className="flex items-center gap-1 text-primary-600 dark:text-primary-400 font-medium group-hover:gap-2 transition-all">
                  Read More
                  <FiArrowRight />
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="text-center mt-12">
          <a
            href="#blog"
            className="btn-secondary inline-flex items-center gap-2"
          >
            View All Posts
            <FiArrowRight />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

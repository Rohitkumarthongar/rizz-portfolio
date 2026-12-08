'use client'

import { useState, useEffect } from 'react'
import { FiPlus, FiEdit, FiTrash2, FiSave, FiX } from 'react-icons/fi'
import { useData } from '@/context/DataContext'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  date: string
  readTime: string
  category: string
  tags: string[]
}

export default function BlogManager() {
  const { blogs, setBlogs } = useData()

  const [isEditing, setIsEditing] = useState(false)
  const [currentBlog, setCurrentBlog] = useState<BlogPost | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    date: '',
    readTime: '',
    category: '',
    tags: '',
  })

  const handleAdd = () => {
    setIsEditing(true)
    setCurrentBlog(null)
    setFormData({
      title: '',
      excerpt: '',
      date: new Date().toISOString().split('T')[0],
      readTime: '',
      category: '',
      tags: '',
    })
  }

  const handleEdit = (blog: BlogPost) => {
    setIsEditing(true)
    setCurrentBlog(blog)
    setFormData({
      title: blog.title,
      excerpt: blog.excerpt,
      date: blog.date,
      readTime: blog.readTime,
      category: blog.category,
      tags: blog.tags.join(', '),
    })
  }

  const handleSave = () => {
    const blogData: BlogPost = {
      id: currentBlog?.id || Date.now().toString(),
      title: formData.title,
      excerpt: formData.excerpt,
      date: formData.date,
      readTime: formData.readTime,
      category: formData.category,
      tags: formData.tags.split(',').map((tag) => tag.trim()),
    }

    if (currentBlog) {
      setBlogs(blogs.map((b) => (b.id === currentBlog.id ? blogData : b)))
    } else {
      setBlogs([...blogs, blogData])
    }

    setIsEditing(false)
    setCurrentBlog(null)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this blog?')) {
      setBlogs(blogs.filter((b) => b.id !== id))
    }
  }

  if (isEditing) {
    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            {currentBlog ? 'Edit Blog' : 'Add New Blog'}
          </h2>
          <button
            onClick={() => setIsEditing(false)}
            className="text-slate-600 dark:text-slate-400 hover:text-primary-600"
          >
            <FiX size={24} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Excerpt</label>
            <textarea
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Date</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Read Time</label>
              <input
                type="text"
                value={formData.readTime}
                onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                placeholder="e.g., 10 min read"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="e.g., ERPNext, React, API"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>

          <button onClick={handleSave} className="btn-primary flex items-center gap-2">
            <FiSave />
            Save Blog
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Blogs</h2>
        <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
          <FiPlus />
          Add Blog
        </button>
      </div>

      <div className="space-y-4">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-primary-500 transition-colors"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-lg font-bold mb-2">{blog.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
                  {blog.excerpt}
                </p>
                <div className="flex gap-4 text-xs text-slate-500">
                  <span>{blog.date}</span>
                  <span>{blog.readTime}</span>
                  <span className="text-primary-600">{blog.category}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(blog)}
                  className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                >
                  <FiEdit />
                </button>
                <button
                  onClick={() => handleDelete(blog.id)}
                  className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

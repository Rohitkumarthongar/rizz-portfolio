'use client'

import { useState } from 'react'
import { FiPlus, FiEdit, FiTrash2, FiSave, FiX } from 'react-icons/fi'
import { useData } from '@/context/DataContext'

interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  highlights: string[]
  github: string
  live: string
}

export default function ProjectManager() {
  const { projects, setProjects } = useData()

  const [isEditing, setIsEditing] = useState(false)
  const [currentProject, setCurrentProject] = useState<Project | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '',
    highlights: '',
    github: '',
    live: '',
  })

  const handleAdd = () => {
    setIsEditing(true)
    setCurrentProject(null)
    setFormData({
      title: '',
      description: '',
      technologies: '',
      highlights: '',
      github: '',
      live: '',
    })
  }

  const handleEdit = (project: Project) => {
    setIsEditing(true)
    setCurrentProject(project)
    setFormData({
      title: project.title,
      description: project.description,
      technologies: project.technologies.join(', '),
      highlights: project.highlights.join(', '),
      github: project.github,
      live: project.live,
    })
  }

  const handleSave = () => {
    const projectData: Project = {
      id: currentProject?.id || Date.now().toString(),
      title: formData.title,
      description: formData.description,
      technologies: formData.technologies.split(',').map((t) => t.trim()),
      highlights: formData.highlights.split(',').map((h) => h.trim()),
      github: formData.github,
      live: formData.live,
    }

    if (currentProject) {
      setProjects(projects.map((p) => (p.id === currentProject.id ? projectData : p)))
    } else {
      setProjects([...projects, projectData])
    }

    setIsEditing(false)
    setCurrentProject(null)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter((p) => p.id !== id))
    }
  }

  if (isEditing) {
    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            {currentProject ? 'Edit Project' : 'Add New Project'}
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
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Technologies (comma separated)
            </label>
            <input
              type="text"
              value={formData.technologies}
              onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
              placeholder="e.g., React, Node.js, MongoDB"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Highlights (comma separated)
            </label>
            <input
              type="text"
              value={formData.highlights}
              onChange={(e) => setFormData({ ...formData, highlights: e.target.value })}
              placeholder="e.g., Real-time sync, Custom API"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">GitHub URL</label>
              <input
                type="url"
                value={formData.github}
                onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Live URL</label>
              <input
                type="url"
                value={formData.live}
                onChange={(e) => setFormData({ ...formData, live: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
          </div>

          <button onClick={handleSave} className="btn-primary flex items-center gap-2">
            <FiSave />
            Save Project
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Projects</h2>
        <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
          <FiPlus />
          Add Project
        </button>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-primary-500 transition-colors"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-2">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(project)}
                  className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                >
                  <FiEdit />
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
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

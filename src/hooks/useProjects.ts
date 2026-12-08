'use client'

import { useEffect, useState } from 'react'
import type { Project } from '@/types'

export function useProjects(featured?: boolean) {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const url = featured ? '/api/projects?featured=true' : '/api/projects'
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setProjects(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [featured])

  return { projects, loading, error }
}

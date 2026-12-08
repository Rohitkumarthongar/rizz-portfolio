'use client'

import { useEffect, useState } from 'react'
import type { Blog } from '@/types'

export function useBlogs(published?: boolean) {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const url = published ? '/api/blogs?published=true' : '/api/blogs'
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setBlogs(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [published])

  return { blogs, loading, error }
}

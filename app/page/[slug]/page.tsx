'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import ComponentRegistry from '@/components/renderer/ComponentRegistry'

interface FunnelPage {
  id: string
  title: string
  slug: string
  sections: any[]
  tenantId: string
}

export default function PublicPage() {
  const params = useParams()
  const slug = params.slug as string || ''
  const [page, setPage] = useState<FunnelPage | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const res = await fetch(`/api/pages?slug=${slug}`)
        if (!res.ok) {
          throw new Error('Page not found')
        }
        const data = await res.json()
        setPage(data)
        document.title = data.title || 'Page'
      } catch (err: any) {
        setError(err.message || 'Page not found')
      } finally {
        setLoading(false)
      }
    }

    fetchPage()
  }, [slug])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-clinic-accent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (error || !page) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
          <p className="text-gray-600">{error || 'Page not found'}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 bg-white shadow">
        <div className="section-container h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-clinic-blue">{page.title}</h1>
        </div>
      </header>

      <main>
        <ComponentRegistry
          sections={page.sections}
          tenantId={page.tenantId}
          pageId={page.id}
          isEditMode={false}
        />
      </main>

      <footer className="bg-clinic-blue text-white py-8">
        <div className="section-container text-center">
          <p>&copy; 2024 Marketing Funnel Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

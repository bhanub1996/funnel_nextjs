'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Plus, Edit, Eye } from 'lucide-react'

interface Page {
  id: string
  title: string
  slug: string
  published: boolean
  sections: any[]
  createdAt: string
}

export default function DashboardPage() {
  const [pages, setPages] = useState<Page[]>([])
  const [loading, setLoading] = useState(true)
  const [tenantId, setTenantId] = useState<string>('')

  useEffect(() => {
    const loadPages = async () => {
      try {
        const demoTenantId = localStorage.getItem('tenantId') || ''
        if (!demoTenantId) {
          setPages([])
          return
        }

        setTenantId(demoTenantId)
        const res = await fetch(`/api/pages?tenantId=${demoTenantId}`)
        if (res.ok) {
          const data = await res.json()
          setPages(data.pages || [])
        }
      } catch (err) {
        console.error('Error loading pages:', err)
      } finally {
        setLoading(false)
      }
    }

    loadPages()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold text-gray-900">Marketing Funnel Pages</h1>
          <p className="text-gray-600 mt-2">Create and manage your sales funnels</p>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Create Button */}
        <div className="mb-8">
          <button className="btn-primary inline-flex items-center gap-2">
            <Plus size={20} />
            Create New Page
          </button>
        </div>

        {/* Pages List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-clinic-accent mx-auto mb-4"></div>
            <p className="text-gray-600">Loading pages...</p>
          </div>
        ) : pages.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No pages yet</h3>
            <p className="text-gray-600 mb-6">Create your first marketing funnel page to get started</p>
            <button className="btn-primary inline-flex items-center gap-2">
              <Plus size={20} />
              Create First Page
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pages.map((page) => (
              <div
                key={page.id}
                className="bg-white rounded-lg shadow hover:shadow-lg transition border border-gray-200 overflow-hidden"
              >
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{page.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{page.slug}</p>

                  <div className="flex gap-2 flex-wrap mb-4">
                    {page.published && (
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full font-semibold">
                        Published
                      </span>
                    )}
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      {page.sections.length} sections
                    </span>
                  </div>

                  <div className="flex gap-2 pt-4 border-t border-gray-200">
                    <Link
                      href={`/admin/pages/${page.id}`}
                      className="flex-1 px-4 py-2 bg-clinic-accent text-white rounded hover:opacity-90 flex items-center justify-center gap-2 text-sm font-semibold"
                    >
                      <Edit size={16} />
                      Edit
                    </Link>
                    <a
                      href={`/page/${page.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 flex items-center justify-center gap-2 text-sm font-semibold"
                    >
                      <Eye size={16} />
                      View
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

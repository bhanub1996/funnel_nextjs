'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Toolbar from '@/components/builder/Toolbar'
import LeftPanel from '@/components/builder/LeftPanel'
import CenterPanel from '@/components/builder/CenterPanel'
import RightPanel from '@/components/builder/RightPanel'
import { Menu } from 'lucide-react'

interface FunnelPage {
  id: string
  title: string
  slug: string
  sections: any[]
  tenantId: string
}

export default function AdminPage() {
  const params = useParams()
  const pageId = params.pageId as string
  const [page, setPage] = useState<FunnelPage | null>(null)
  const [sections, setSections] = useState<any[]>([])
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    const loadPage = async () => {
      try {
        const res = await fetch(`/api/pages/${pageId}`)
        if (!res.ok) throw new Error('Page not found')
        const data = await res.json()
        setPage(data)
        setSections(data.sections || [])
      } catch (err) {
        console.error('Error loading page:', err)
      } finally {
        setLoading(false)
      }
    }

    loadPage()
  }, [pageId])

  const handleSave = async () => {
    if (!pageId) return

    setSaving(true)
    try {
      const res = await fetch(`/api/pages/${pageId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sections }),
      })
      if (res.ok) {
        console.log('✅ Changes saved')
      }
    } catch (err) {
      console.error('Error saving:', err)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-clinic-accent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading page editor...</p>
        </div>
      </div>
    )
  }

  if (!page) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Error</h2>
          <p className="text-gray-600">Page not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Toolbar
        pageTitle={page.title}
        isSaving={saving}
        onSave={handleSave}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex w-full pt-16">
        {sidebarOpen && (
          <div className="w-64 bg-white border-r border-gray-200 overflow-y-auto">
            <LeftPanel
              page={page}
              sections={sections}
              selectedSectionId={selectedSectionId}
              onSelectSection={setSelectedSectionId}
            />
          </div>
        )}

        <div className="flex-1 overflow-auto bg-gray-50">
          <CenterPanel
            page={page}
            sections={sections}
            selectedSectionId={selectedSectionId}
            onSelectSection={setSelectedSectionId}
          />
        </div>

        {selectedSectionId && (
          <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
            <RightPanel
              section={sections.find((s) => s.id === selectedSectionId)}
            />
          </div>
        )}
      </div>
    </div>
  )
}

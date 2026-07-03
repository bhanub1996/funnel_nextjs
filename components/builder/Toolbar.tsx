'use client'

import React from 'react'
import { Save, Eye } from 'lucide-react'

interface ToolbarProps {
  pageTitle: string
  isSaving: boolean
  onSave: () => void
  sidebarOpen: boolean
  onToggleSidebar: () => void
}

export default function Toolbar({
  pageTitle,
  isSaving,
  onSave,
  sidebarOpen,
  onToggleSidebar,
}: ToolbarProps) {
  return (
    <div className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-50 shadow-sm">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-gray-100 rounded"
          title="Toggle sidebar"
        >
          ☰
        </button>
        <h1 className="text-xl font-bold text-gray-900">{pageTitle}</h1>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={onSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-4 py-2 bg-clinic-accent text-white rounded-lg hover:opacity-90 disabled:opacity-50 transition"
        >
          <Save size={20} />
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  )
}

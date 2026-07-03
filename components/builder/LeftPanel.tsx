'use client'

import React, { useState } from 'react'
import { Trash2, Eye, EyeOff, Plus, Smartphone, Tablet, Monitor, ChevronDown } from 'lucide-react'
import ComponentRegistry from '@/components/renderer/ComponentRegistry'

// Left Panel
export function LeftPanel({
  page,
  sections,
  selectedSectionId,
  onSelectSection,
}: any) {
  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-4 text-gray-900">Page Layers</h2>

      <div className="mb-6 p-3 bg-gray-100 rounded">
        <h3 className="font-semibold text-sm text-gray-700">{page.title}</h3>
        <p className="text-xs text-gray-500 mt-1">{page.slug}</p>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-semibold text-gray-700">Sections ({sections.length})</h3>
          <button className="p-1 hover:bg-gray-200 rounded" title="Add section">
            <Plus size={16} />
          </button>
        </div>

        {sections
          .sort((a: any, b: any) => (a.order || 0) - (b.order || 0))
          .map((section: any) => (
            <div
              key={section.id}
              className={`p-3 rounded border-2 cursor-pointer transition ${
                selectedSectionId === section.id
                  ? 'border-clinic-accent bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => onSelectSection(section.id)}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="font-semibold text-sm text-gray-900">
                    {section.title || section.type}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{section.type}</p>
                </div>

                <div className="flex gap-1">
                  <button
                    className="p-1 hover:bg-gray-200 rounded"
                    onClick={(e) => {
                      e.stopPropagation()
                    }}
                    title="Toggle visibility"
                  >
                    {section.visible !== false ? (
                      <Eye size={14} className="text-green-600" />
                    ) : (
                      <EyeOff size={14} className="text-gray-400" />
                    )}
                  </button>

                  <button
                    className="p-1 hover:bg-red-100 rounded"
                    onClick={(e) => {
                      e.stopPropagation()
                    }}
                    title="Delete section"
                  >
                    <Trash2 size={14} className="text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>

      {sections.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <p className="text-sm">No sections yet</p>
        </div>
      )}
    </div>
  )
}

// Center Panel
export function CenterPanel({
  page,
  sections,
  selectedSectionId,
  onSelectSection,
}: any) {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')

  const deviceSizes: Record<string, number> = {
    desktop: 1200,
    tablet: 768,
    mobile: 375,
  }

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white border-b border-gray-200 p-4 flex items-center gap-2">
        <span className="text-sm font-semibold text-gray-700">Device:</span>
        {Object.entries(deviceSizes).map(([key, width]) => (
          <button
            key={key}
            onClick={() => setDevice(key as any)}
            className={`p-2 rounded transition ${
              device === key
                ? 'bg-clinic-accent text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {key === 'desktop' && <Monitor size={18} />}
            {key === 'tablet' && <Tablet size={18} />}
            {key === 'mobile' && <Smartphone size={18} />}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-auto bg-gray-100 flex items-start justify-center p-8">
        <div style={{ width: `${deviceSizes[device]}px` }} className="bg-white shadow-lg rounded">
          <ComponentRegistry
            sections={sections}
            tenantId={page.tenantId}
            pageId={page.id}
            isEditMode={true}
            onSectionSelect={onSelectSection}
            selectedSectionId={selectedSectionId}
          />
        </div>
      </div>
    </div>
  )
}

// Right Panel
export function RightPanel({ section }: any) {
  const [activeTab, setActiveTab] = useState<'content' | 'style'>('content')

  if (!section) {
    return (
      <div className="p-4 text-center text-gray-500">
        <p className="text-sm">Select a section to edit properties</p>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      <div className="border-b border-gray-200 flex">
        <button
          onClick={() => setActiveTab('content')}
          className={`flex-1 py-3 px-4 text-sm font-semibold border-b-2 transition ${
            activeTab === 'content'
              ? 'border-clinic-accent text-clinic-accent'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Content
        </button>
        <button
          onClick={() => setActiveTab('style')}
          className={`flex-1 py-3 px-4 text-sm font-semibold border-b-2 transition ${
            activeTab === 'style'
              ? 'border-clinic-accent text-clinic-accent'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Style
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'content' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Section Title
              </label>
              <input
                type="text"
                defaultValue={section.title}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-clinic-accent"
                placeholder="Section title"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Visibility
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  defaultChecked={section.visible !== false}
                  className="w-4 h-4 text-clinic-accent rounded"
                />
                <span className="text-sm text-gray-600">Visible on page</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'style' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Background Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  defaultValue={section.styling?.backgroundColor || '#ffffff'}
                  className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  defaultValue={section.styling?.backgroundColor || '#ffffff'}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Padding
              </label>
              <input
                type="number"
                defaultValue={section.styling?.padding || 48}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                min="0"
                step="8"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Min Height
              </label>
              <input
                type="number"
                defaultValue={section.styling?.minHeight || 400}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                min="200"
                step="50"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default LeftPanel

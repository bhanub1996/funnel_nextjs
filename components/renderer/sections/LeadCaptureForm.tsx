'use client'

import React, { useState } from 'react'

export default function LeadCaptureForm({
  section,
  tenantId,
  pageId,
}: {
  section: any
  tenantId: string
  pageId: string
}) {
  const { styling, content } = section
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenantId,
          pageId,
          ...formData,
          source: 'web-form',
        }),
      })

      if (res.ok) {
        setMessage({
          type: 'success',
          text: 'Thank you! We will contact you soon.',
        })
        setFormData({ name: '', email: '', phone: '', preferredDate: '' })
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        setMessage({
          type: 'error',
          text: 'Failed to submit form. Please try again.',
        })
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'Failed to submit form. Please try again.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="lead-form"
      style={{
        backgroundColor: styling.backgroundColor || '#0f172a',
        padding: `${styling.padding || 48}px`,
        minHeight: styling.minHeight || 500,
      }}
      className="flex items-center justify-center"
    >
      <div className="section-container max-w-2xl w-full">
        {content.textBlocks?.map((textBlock: any) => {
          const Tag = textBlock.tag as keyof JSX.IntrinsicElements
          return (
            <Tag
              key={textBlock.id}
              style={{
                color: textBlock.color,
                textAlign: textBlock.alignment as any,
              }}
              className="text-center mb-8"
            >
              {textBlock.text}
            </Tag>
          )
        })}

        <form onSubmit={handleSubmit} className="space-y-4 bg-white p-8 rounded-lg shadow-lg">
          {message && (
            <div
              className={`p-4 rounded text-white ${
                message.type === 'success' ? 'bg-green-500' : 'bg-red-500'
              }`}
            >
              {message.text}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-clinic-accent focus:border-clinic-accent"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-clinic-accent focus:border-clinic-accent"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-clinic-accent focus:border-clinic-accent"
              placeholder="+1 (555) 000-0000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Consultation Date
            </label>
            <input
              type="datetime-local"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-clinic-accent focus:border-clinic-accent"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Submitting...' : 'Book Your Consultation'}
          </button>
        </form>
      </div>
    </section>
  )
}

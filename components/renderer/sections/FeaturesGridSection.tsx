'use client'

import React from 'react'
import * as Icons from 'lucide-react'

export default function FeaturesGridSection({ section }: { section: any }) {
  const { styling, content } = section

  return (
    <section
      style={{
        backgroundColor: styling.backgroundColor || '#ffffff',
        padding: `${styling.padding || 48}px`,
        minHeight: styling.minHeight,
      }}
    >
      <div className="section-container">
        {section.title && (
          <h2 className="text-4xl font-bold text-center mb-16">{section.title}</h2>
        )}

        <div className="grid md:grid-cols-3 gap-8">
          {content.gridItems?.map((item: any) => {
            const IconComponent = item.icon ? (Icons as any)[item.icon] : null
            return (
              <div key={item.id} className="card">
                {IconComponent && (
                  <div className="mb-4">
                    <IconComponent size={40} className="text-clinic-accent" />
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

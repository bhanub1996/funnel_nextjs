'use client'

import React from 'react'
import HeroSection from './sections/HeroSection'
import FeaturesGridSection from './sections/FeaturesGridSection'
import LeadCaptureForm from './sections/LeadCaptureForm'
import { TestimonialSection, FaqSection, TourPlanSection, PricingTableSection, CtaSection } from './sections/stubs'

interface ComponentRegistryProps {
  sections: any[]
  tenantId: string
  pageId: string
  isEditMode?: boolean
  onSectionSelect?: (sectionId: string) => void
  selectedSectionId?: string
}

const sectionComponents: Record<string, React.ComponentType<any>> = {
  hero: HeroSection,
  'features-grid': FeaturesGridSection,
  'testimonial-slider': TestimonialSection,
  'faq-accordion': FaqSection,
  'lead-capture-form': LeadCaptureForm,
  'tour-plan': TourPlanSection,
  'pricing-table': PricingTableSection,
  'cta-section': CtaSection,
}

export default function ComponentRegistry({
  sections,
  tenantId,
  pageId,
  isEditMode = false,
  onSectionSelect,
  selectedSectionId,
}: ComponentRegistryProps) {
  return (
    <>
      {sections
        .filter((section) => section.visible !== false)
        .sort((a, b) => (a.order || 0) - (b.order || 0))
        .map((section) => {
          const Component = sectionComponents[section.type]

          if (!Component) {
            console.warn(`Unknown section type: ${section.type}`)
            return null
          }

          return (
            <div
              key={section.id}
              className={`relative group ${
                isEditMode && selectedSectionId === section.id ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => isEditMode && onSectionSelect?.(section.id)}
            >
              {isEditMode && (
                <div className="absolute -top-8 left-0 bg-blue-500 text-white px-2 py-1 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-50">
                  {section.type}
                </div>
              )}
              <Component
                section={section}
                tenantId={tenantId}
                pageId={pageId}
              />
            </div>
          )
        })}
    </>
  )
}

'use client'

import React, { useState } from 'react'
import { Star, ChevronDown } from 'lucide-react'

// Testimonial Section
export function TestimonialSection({ section }: { section: any }) {
  const { styling, content } = section
  return (
    <section style={{ backgroundColor: styling.backgroundColor || '#f1f5f9', padding: `${styling.padding || 48}px` }}>
      <div className="section-container">
        {section.title && <h2 className="text-4xl font-bold text-center mb-16">{section.title}</h2>}
        <div className="grid md:grid-cols-2 gap-8">
          {content.testimonials?.map((testimonial: any) => (
            <div key={testimonial.id} className="bg-white p-8 rounded-lg shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating || 5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
              <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// FAQ Section
export function FaqSection({ section }: { section: any }) {
  const { styling, content } = section
  const [expanded, setExpanded] = useState<Set<string>>(new Set())

  const toggleItem = (id: string) => {
    const newExpanded = new Set(expanded)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpanded(newExpanded)
  }

  return (
    <section style={{ backgroundColor: styling.backgroundColor || '#ffffff', padding: `${styling.padding || 48}px` }}>
      <div className="section-container max-w-2xl mx-auto">
        {section.title && <h2 className="text-4xl font-bold text-center mb-16">{section.title}</h2>}
        <div className="space-y-4">
          {content.faqItems?.map((item: any) => (
            <div key={item.id} className="border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition"
              >
                <h3 className="font-semibold text-left">{item.question}</h3>
                <ChevronDown
                  size={20}
                  className={`transition-transform ${expanded.has(item.id) ? 'rotate-180' : ''}`}
                />
              </button>
              {expanded.has(item.id) && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-700">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Tour Plan Section
export function TourPlanSection({ section }: { section: any }) {
  const { styling, content } = section
  return (
    <section style={{ backgroundColor: styling.backgroundColor || '#ffffff', padding: `${styling.padding || 48}px` }}>
      <div className="section-container">
        <h2 className="text-4xl font-bold text-center mb-16">{section.title || 'Tour Plan'}</h2>
        <div className="space-y-6">
          {content.tourPlanItems?.map((item: any) => (
            <div key={item.id} className="flex gap-4">
              <div className="text-lg font-bold text-clinic-accent min-w-[80px]">{item.time}</div>
              <div>
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Pricing Table Section
export function PricingTableSection({ section }: { section: any }) {
  const { styling, content } = section
  return (
    <section style={{ backgroundColor: styling.backgroundColor || '#ffffff', padding: `${styling.padding || 48}px` }}>
      <div className="section-container">
        <h2 className="text-4xl font-bold text-center mb-16">{section.title || 'Pricing'}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {content.pricingTiers?.map((tier: any) => (
            <div key={tier.id} className={`p-8 rounded-lg ${tier.highlighted ? 'bg-clinic-accent text-white scale-105' : 'bg-gray-50'}`}>
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <p className="text-4xl font-bold mb-4">${tier.price}</p>
              <p className="mb-6">{tier.description}</p>
              <ul className="space-y-2 mb-8">
                {tier.features?.map((feature: string, i: number) => (
                  <li key={i} className="flex items-center gap-2">
                    <span>✓</span> {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded font-semibold ${tier.highlighted ? 'bg-white text-clinic-accent' : 'bg-clinic-accent text-white'}`}>
                {tier.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA Section
export function CtaSection({ section }: { section: any }) {
  const { styling, content } = section
  return (
    <section style={{ backgroundColor: styling.backgroundColor || '#0ea5e9', padding: `${styling.padding || 48}px`, color: 'white' }}>
      <div className="section-container text-center">
        {content.textBlocks?.map((text: any) => (
          <p key={text.id} className="text-2xl font-bold mb-6">
            {text.text}
          </p>
        ))}
        {content.buttonBlocks?.map((btn: any) => (
          <button key={btn.id} className="btn-primary mt-4">
            {btn.label}
          </button>
        ))}
      </div>
    </section>
  )
}

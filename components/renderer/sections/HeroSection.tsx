'use client'

import React from 'react'
import * as Icons from 'lucide-react'

export default function HeroSection({ section }: { section: any }) {
  const { styling, content } = section

  return (
    <section
      style={{
        backgroundColor: styling.backgroundColor || '#ffffff',
        backgroundImage: styling.backgroundImage ? `url(${styling.backgroundImage})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: styling.minHeight || 600,
      }}
      className="flex items-center justify-center"
    >
      <div className="section-container py-20">
        <div className="text-center max-w-3xl mx-auto">
          {content.textBlocks?.map((textBlock: any) => {
            const Tag = textBlock.tag as keyof JSX.IntrinsicElements
            return (
              <Tag
                key={textBlock.id}
                style={{
                  color: textBlock.color,
                  fontSize: `${textBlock.fontSize}px`,
                  fontWeight: textBlock.fontWeight,
                  lineHeight: textBlock.lineHeight,
                  textAlign: textBlock.alignment as any,
                }}
                className="mb-6"
              >
                {textBlock.text}
              </Tag>
            )
          })}

          {content.mediaBlocks?.map((media: any) => (
            <div key={media.id} className="my-8">
              {media.type === 'image' && (
                <img
                  src={media.url}
                  alt={media.alt}
                  width={media.width}
                  height={media.height}
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              )}
            </div>
          ))}

          <div className="flex flex-wrap gap-4 justify-center mt-8">
            {content.buttonBlocks?.map((button: any) => (
              <button
                key={button.id}
                onClick={() => {
                  if (button.actionType === 'anchor-scroll' && button.actionValue) {
                    const element = document.getElementById(button.actionValue)
                    element?.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                style={{
                  backgroundColor: button.variant === 'solid' ? (button.color || '#0ea5e9') : 'transparent',
                  color: button.variant === 'solid' ? 'white' : (button.color || '#0ea5e9'),
                  border: button.variant === 'outline' ? `2px solid ${button.color || '#0ea5e9'}` : 'none',
                }}
                className="px-8 py-4 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2"
              >
                {button.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

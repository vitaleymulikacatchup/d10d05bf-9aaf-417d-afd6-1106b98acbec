'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import ContentCard from './ContentCard'

interface ContentItem {
  title: string
  type: string
  rating: string
  image: string
}

interface ContentSectionProps {
  title: string
  items: ContentItem[]
}

const ContentSection = ({ title, items }: ContentSectionProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerView = 6
  const maxIndex = Math.max(0, items.length - itemsPerView)

  const handlePrevious = () => {
    setCurrentIndex(Math.max(0, currentIndex - itemsPerView))
  }

  const handleNext = () => {
    setCurrentIndex(Math.min(maxIndex, currentIndex + itemsPerView))
  }

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="p-2 rounded-full bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            className="p-2 rounded-full bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${(currentIndex / itemsPerView) * 100}%)` }}
        >
          {items.map((item, index) => (
            <div key={index} className="flex-none w-1/6 px-2">
              <ContentCard {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ContentSection
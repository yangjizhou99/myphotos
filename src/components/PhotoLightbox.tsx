'use client'
import { useState } from 'react'
import Image from 'next/image'

interface PhotoLightboxProps {
  photos: Array<{
    id: string
    object_key: string
    title?: string
    exif?: any
  }>
  initialIndex?: number
  onClose: () => void
}

export default function PhotoLightbox({ photos, initialIndex = 0, onClose }: PhotoLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)

  return (
    <div className="lightbox-overlay">
      <button className="close-btn" onClick={onClose}>×</button>
      <div className="lightbox-content">
        <Image
          src={`/api/process-image?id=${photos[currentIndex].id}`}
          alt={photos[currentIndex].title || 'Photo'}
          fill
          style={{ objectFit: 'contain' }}
        />
      </div>
      {photos.length > 1 && (
        <div className="lightbox-nav">
          <button onClick={() => setCurrentIndex((prev) => (prev > 0 ? prev - 1 : photos.length - 1))}>
            Previous
          </button>
          <span>{currentIndex + 1} / {photos.length}</span>
          <button onClick={() => setCurrentIndex((prev) => (prev < photos.length - 1 ? prev + 1 : 0))}>
            Next
          </button>
        </div>
      )}
    </div>
  )
}

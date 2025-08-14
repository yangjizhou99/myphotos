'use client'
import Image from 'next/image'

interface PhotoCardProps {
  photo: {
    id: string
    object_key: string
    title?: string
    description?: string
    rating?: number
    fav?: boolean
    tags?: string[]
    exif?: any
  }
}

export default function PhotoCard({ photo }: PhotoCardProps) {
  return (
    <div className="photo-card">
      <Image
        src={`/api/process-image?id=${photo.id}`}
        alt={photo.title || 'Photo'}
        width={300}
        height={200}
      />
      <div className="photo-info">
        <h3>{photo.title || 'Untitled'}</h3>
        {photo.exif && (
          <div className="exif-info">
            <span>{photo.exif.camera}</span>
            <span>{photo.exif.lens}</span>
            <span>{photo.exif.exposureTime}</span>
          </div>
        )}
      </div>
    </div>
  )
}

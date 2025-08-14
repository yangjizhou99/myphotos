'use client'
import { useCallback } from 'react'
import { readBasicExif } from '@/lib/exif'
import { useDropzone } from 'react-dropzone'

interface UploadDropzoneProps {
  userId: string
}

export default function UploadDropzone({ userId }: UploadDropzoneProps) {
  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    for (const file of acceptedFiles) {
      try {
        const exif = await readBasicExif(file)
        const { uploadUrl, photoId } = await (
          await fetch('/api/upload-url', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              filename: file.name,
              contentType: file.type,
              userId
            })
          })
        ).json()

        const uploadResult = await fetch(uploadUrl, {
          method: 'PUT',
          body: file,
          headers: { 'Content-Type': file.type }
        })

        if (uploadResult.ok) {
          await fetch('/api/process-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              photoId,
              userId,
              exif,
              mime: file.type,
              size: file.size
            })
          })
        }
      } catch (error) {
        console.error('Upload failed:', error)
      }
    }
  }, [userId])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop })

  return (
    <div {...getRootProps()}>
      <input {...getInputProps()} />
      {isDragActive ? (
        <p>Drop the files here ...</p>
      ) : (
        <p>Drag and drop files here, or click to select files</p>
      )}
    </div>
  )
}

'use client'
import { supabase } from '@/lib/supabaseClient'
import { notFound } from 'next/navigation'

export default function PhotoDetailPage({ params }: { params: { id: string } }) {
  const { data: { user } } = supabase.auth.getUser()
  const photoId = params.id

  return (
    <div>
      <h1>照片详情: {photoId}</h1>
      {/* 照片详情展示区 */}
    </div>
  )
}

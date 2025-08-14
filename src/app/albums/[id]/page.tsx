'use client'
import { supabase } from '@/lib/supabaseClient'
import { notFound } from 'next/navigation'

export default function AlbumDetailPage({ params }: { params: { id: string } }) {
  const { data: { user } } = supabase.auth.getUser()
  const albumId = params.id

  return (
    <div>
      <h1>相册详情: {albumId}</h1>
      {/* 相册照片网格展示区 */}
    </div>
  )
}

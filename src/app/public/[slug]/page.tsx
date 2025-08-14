'use client'
import { supabase } from '@/lib/supabaseClient'
import { notFound } from 'next/navigation'

export default function PublicSharePage({ params }: { params: { slug: string } }) {
  const shareSlug = params.slug

  return (
    <div>
      <h1>公开分享: {shareSlug}</h1>
      {/* 公开相册/照片展示区 */}
    </div>
  )
}

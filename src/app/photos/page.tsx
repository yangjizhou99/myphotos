'use client'
import { supabase } from '@/lib/supabaseClient'
import UploadDropzone from '@/components/UploadDropzone'

export default function PhotosPage() {
  const { data: { user } } = supabase.auth.getUser()

  return (
    <div>
      <UploadDropzone userId={user?.id!} />
      {/* 照片网格展示区 */}
    </div>
  )
}

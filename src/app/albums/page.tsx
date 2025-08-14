'use client'
import { supabase } from '@/lib/supabaseClient'

export default function AlbumsPage() {
  const { data: { user } } = supabase.auth.getUser()

  return (
    <div>
      <h1>我的相册</h1>
      {/* 相册列表展示区 */}
    </div>
  )
}

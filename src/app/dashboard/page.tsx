'use client'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const router = useRouter()
  const { data: { user } } = supabase.auth.getUser()

  return (
    <div>
      <h1>你好，{user?.email}</h1>
    </div>
  )
}

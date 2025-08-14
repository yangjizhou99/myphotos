import { supabaseAdmin } from '@/lib/supabaseServer'
import { presignPut } from '@/lib/storage/r2'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const { filename, contentType, userId } = await request.json()
  const photoId = crypto.randomUUID()
  const objectKey = `originals/${userId}/${photoId}.${filename.split('.').pop()}`

  // 创建photos记录
  const { error } = await supabaseAdmin
    .from('photos')
    .insert({
      id: photoId,
      user_id: userId,
      object_key: objectKey,
      mime: contentType
    })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const uploadUrl = await presignPut(objectKey, contentType)
  return NextResponse.json({ uploadUrl, photoId, objectKey })
}

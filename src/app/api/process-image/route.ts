import { supabaseAdmin } from '@/lib/supabaseServer'
import { resizeTo, detectImageSize } from '@/lib/imaging'
import { r2 } from '@/lib/storage/r2'
import { GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const { photoId, userId, exif, mime, size } = await request.json()

  // 获取原图
  const getCmd = new GetObjectCommand({
    Bucket: process.env.R2_BUCKET!,
    Key: `originals/${userId}/${photoId}.${mime.split('/')[1]}`
  })
  const originalImage = await r2.send(getCmd)
  const imageBuffer = await originalImage.Body?.transformToByteArray()

  if (!imageBuffer) {
    return NextResponse.json({ error: 'Image not found' }, { status: 404 })
  }

  // 处理图片
  const sizes = [2048, 1024, 320]
  const results = await Promise.all(sizes.map(async size => {
    const resizedBuffer = await resizeTo(Buffer.from(imageBuffer), size)
    const key = `deriv/${userId}/${photoId}_${size}.jpg`
    
    const putCmd = new PutObjectCommand({
      Bucket: process.env.R2_BUCKET!,
      Key: key,
      Body: resizedBuffer,
      ContentType: 'image/jpeg'
    })
    await r2.send(putCmd)

    return { size, key }
  }))

  // 更新数据库
  const { width, height } = await detectImageSize(Buffer.from(imageBuffer))
  const { error } = await supabaseAdmin
    .from('photos')
    .update({
      w: width,
      h: height,
      size,
      mime,
      exif,
      has_gps: !!exif.lat,
      lat: exif.lat,
      lon: exif.lon,
      taken_at: exif.takenAt
    })
    .eq('id', photoId)
    .eq('user_id', userId)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ results })
}

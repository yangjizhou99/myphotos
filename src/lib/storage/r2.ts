import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

const endpoint = `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`
export const r2 = new S3Client({
  region: 'auto',
  endpoint,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  }
})

export function objectKeyOriginal(userId: string, photoId: string, ext='jpg') {
  return `originals/${userId}/${photoId}.${ext}`
}

export function objectKeyDeriv(userId: string, photoId: string, size: number, ext='jpg') {
  return `deriv/${userId}/${photoId}_${size}.${ext}`
}

export async function presignPut(objectKey: string, contentType: string) {
  const cmd = new PutObjectCommand({ 
    Bucket: process.env.R2_BUCKET!, 
    Key: objectKey, 
    ContentType: contentType 
  })
  return getSignedUrl(r2, cmd, { expiresIn: 60 }) // 60秒有效期
}

export async function presignGet(objectKey: string) {
  const cmd = new GetObjectCommand({ 
    Bucket: process.env.R2_BUCKET!, 
    Key: objectKey 
  })
  return getSignedUrl(r2, cmd, { expiresIn: 60 * 10 }) // 10分钟有效期
}

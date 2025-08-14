import sharp from 'sharp'

interface ImageSize {
  width: number
  height: number
}

export async function resizeTo(buffer: Buffer, size: number): Promise<Buffer> {
  return sharp(buffer)
    .resize(size, size, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 85 })
    .toBuffer()
}

export async function detectImageSize(buffer: Buffer): Promise<ImageSize> {
  const { width, height } = await sharp(buffer).metadata()
  return {
    width: width || 0,
    height: height || 0
  }
}

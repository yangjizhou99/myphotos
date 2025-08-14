import * as exifr from 'exifr'

export interface BasicExif {
  camera?: string
  lens?: string
  fNumber?: number
  exposureTime?: string
  iso?: number
  focalLength?: number
  takenAt?: Date
  lat?: number
  lon?: number
}

export async function readBasicExif(file: File): Promise<BasicExif> {
  const exif = await exifr.parse(file)
  
  return {
    camera: exif?.Make + ' ' + exif?.Model,
    lens: exif?.LensModel,
    fNumber: exif?.FNumber,
    exposureTime: exif?.ExposureTime,
    iso: exif?.ISO,
    focalLength: exif?.FocalLength,
    takenAt: exif?.DateTimeOriginal,
    lat: exif?.latitude,
    lon: exif?.longitude
  }
}

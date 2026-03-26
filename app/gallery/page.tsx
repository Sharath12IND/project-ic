import GalleryClient from '@/components/gallery/GalleryClient'
import galleryData from '@/lib/gallery-data.json'

export default function GalleryPage() {
  return <GalleryClient media={galleryData} />
}

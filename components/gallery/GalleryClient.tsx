'use client'

import { useState } from 'react'
import { InfiniteCanvas } from '@/components/gallery/index'
import { Navbar } from '@/components/Navbar'

interface MediaItem {
  url: string
  width: number
  height: number
}

interface GalleryClientProps {
  media: MediaItem[]
}

export default function GalleryClient({ media }: GalleryClientProps) {
  const [progress, setProgress] = useState(0)

  return (
    <main className="relative w-screen h-screen bg-black overflow-hidden m-0 p-0 overscroll-none block">
      {/* Semi-transparent navbar overlay */}
      <div className="absolute top-0 w-full z-50 pointer-events-auto">
        <Navbar />
      </div>

      {progress < 100 && (
        <div className="absolute inset-0 z-40 bg-black flex items-center justify-center pointer-events-none">
          <div className="text-white/60 font-mono text-sm tracking-widest uppercase">
            LOADING CANVAS [{Math.round(progress)}%]
          </div>
        </div>
      )}

      <div className="absolute inset-0 w-full h-full">
        {media.length > 0 ? (
            <InfiniteCanvas 
            media={media} 
            onTextureProgress={setProgress}
            backgroundColor="#000000"
            fogColor="#0d0d1a"
            showControls={false}
            showFps={false}
            />
        ) : (
            <div className="absolute inset-0 flex items-center justify-center text-white/50 text-sm">
                No media found in public/gallery folder
            </div>
        )}
      </div>
    </main>
  )
}

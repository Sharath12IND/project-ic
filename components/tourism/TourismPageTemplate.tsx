'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import Image from 'next/image'

export interface TourismLocation {
  id: string
  name: string
  description: string
  imageUrl?: string
  link?: string
}

interface TourismPageTemplateProps {
  title: string
  description?: string
  locations: TourismLocation[]
}

export function TourismPageTemplate({ title, description, locations }: TourismPageTemplateProps) {
  const headerRef = useRef<HTMLDivElement>(null)
  const isHeaderInView = useInView(headerRef, { once: true, amount: 0.1 })

  return (
    <div className="min-h-screen w-full relative pt-32 pb-24 text-black">
      {/* Radial Gradient Background */}
      <div
        className="absolute top-0 left-0 right-0 h-112.5 md:h-150 z-0 pointer-events-none"
        style={{
          background: "radial-gradient(125% 125% at 50% 90%, #fff 40%, #0005ff 100%)",
        }}
      />
      <div className="container mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        <motion.div
          ref={headerRef}
          className="mb-16 md:mb-24 max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-bold tracking-[0.2em] uppercase">Discover Anantapur</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-black leading-[1.1] tracking-tight mb-6">
            {title}
          </h1>
          {description && (
            <p className="text-lg text-gray-600 leading-relaxed">
              {description}
            </p>
          )}
        </motion.div>

        <div className="space-y-24 md:space-y-32">
          {locations.map((loc, idx) => (
            <LocationCard key={loc.id} location={loc} index={idx} />
          ))}
        </div>
      </div>
    </div>
  )
}

function LocationCard({ location, index }: { location: TourismLocation; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 lg:gap-16 items-center`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="w-full lg:w-[40%] shrink-0 relative aspect-[4/3] rounded-sm overflow-hidden shadow-lg bg-gray-200">
        {location.imageUrl ? (
          <Image 
            src={location.imageUrl} 
            alt={location.name}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover hover:scale-105 transition-transform duration-700"
            quality={90}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            Image not available
          </div>
        )}
      </div>

      <div className="w-full lg:w-[60%] flex flex-col justify-center">
        <div className="text-brand font-black text-7xl lg:text-[7rem] opacity-20 mb-4 lg:mb-6 leading-none">{String(index + 1).padStart(2, '0')}</div>
        <h2 className="text-4xl lg:text-5xl font-black mb-6 text-black tracking-tight">{location.name}</h2>
        <div className="prose prose-xl text-gray-700 leading-relaxed max-w-none">
          <p className="whitespace-pre-wrap">{location.description}</p>
        </div>
        {location.link && (
          <a 
            href={location.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-8 text-brand font-bold hover:underline"
          >
            View on Map
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          </a>
        )}
      </div>
    </motion.div>
  )
}

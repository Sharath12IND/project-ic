'use client'

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import Image from "next/image"
import { speakersList } from "@/data/speakers"

export function FeaturedSpeakers() {
  const containerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  
  // Extract strictly the top 3 featured
  const featured = speakersList.filter(s => s.featured).slice(0, 3)

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start 90%", "start 40%"]
  })

  // Staggered X/Y-axis assembly scrubs for exact scroll binding (Clamp effect)
  const xLeft = useTransform(scrollYProgress, [0, 1], [-150, 0])
  const yCenter = useTransform(scrollYProgress, [0, 1], [150, 0])
  const xRight = useTransform(scrollYProgress, [0, 1], [150, 0])

  return (
    <section ref={containerRef} className="py-24 bg-white border-y border-gray-200 w-full relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full">
        
        {/* Foundation Header */}
        <div className="flex flex-col items-center text-center mb-24">
          <div className="inline-block px-4 py-1.5 border border-brand/20 bg-brand/5 text-brand font-bold tracking-widest uppercase text-xs rounded-full mb-6">
            Guest of Honor
          </div>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
            Distinguished <span className="text-brand">Guests</span>
          </h2>
        </div>

        {/* Scroll Assembled Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-12 pb-12 overflow-visible">
          {featured.map((speaker, i) => {
            // Apply clamping scroll bounds: center rises, outer sides clamp in
            const xOffset = i === 1 ? 0 : (i === 0 ? xLeft : xRight)
            const yOffset = i === 1 ? yCenter : 0
            const elevation = i === 1 ? "shadow-2xl z-20 border-brand" : "shadow-xl z-10 border-gray-200"

            return (
              <motion.div
                key={speaker.id}
                style={{ x: xOffset, y: yOffset }}
                className={`relative bg-surface border ${elevation} group p-6 flex flex-col items-center text-center transition-colors duration-500 h-full`}
              >
                {/* Structural Corner Crosshairs for the center entity */}
                {i === 1 && (
                  <>
                    <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-brand" />
                    <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-brand" />
                    <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-brand" />
                    <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-brand" />
                  </>
                )}

                {/* Oversized Image Block */}
                <div className="w-full aspect-square relative mb-8 overflow-hidden bg-gray-100 border border-gray-200">
                  {speaker.image ? (
                    <Image
                      src={speaker.image}
                      alt={speaker.name}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      PHOTO
                    </div>
                  )}
                  {/* Internal Architectural Lines */}
                  <div className="absolute inset-0 border border-black/5 pointer-events-none" />
                </div>

                {/* Typographical Stack */}
                <h3 className="text-2xl font-black uppercase tracking-tight mb-3 group-hover:text-brand transition-colors">
                  {speaker.name}
                </h3>
                <div className="w-8 h-px bg-brand mb-4" />
                <p className="text-gray-500 text-sm font-medium tracking-wide uppercase px-2 leading-relaxed">
                  {speaker.role}
                </p>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
